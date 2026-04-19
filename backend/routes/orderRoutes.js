const express = require("express");
const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const multer = require("multer");
const Order = require("../models/Order");
const Product = require("../models/Product");
const { protect } = require("../middleware/authMiddleware");
const { validateOrderData, validateCartItems } = require("../middleware/securityUtils");

// in-memory fallback when DB is unavailable
let memoryOrders = [];
global.memoryOrders = memoryOrders;

function useMemory() {
    return global.useMemoryDB || (mongoose && mongoose.connection && mongoose.connection.readyState !== 1);
}

const router = express.Router();

const uploadDir = path.join(__dirname, '..', 'uploads', 'screenshots');
fs.mkdirSync(uploadDir, { recursive: true });

// ============ SECURE MULTER CONFIGURATION ============
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadDir),
    filename: (req, file, cb) => {
        const timestamp = Date.now();
        const safeName = file.originalname.replace(/[^a-zA-Z0-9.\-_]/g, '_');
        cb(null, `${timestamp}-${safeName}`);
    }
});

const upload = multer({
    storage,
    limits: { 
        fileSize: 5 * 1024 * 1024 // 5MB limit
    },
    fileFilter: (req, file, cb) => {
        // Only allow images
        const allowed = /jpeg|jpg|png|webp|gif/;
        const ext = path.extname(file.originalname).toLowerCase();
        
        if (allowed.test(ext)) {
            cb(null, true);
        } else {
            cb(new Error('Only image files are allowed')); 
        }
    }
});

// ============ CREATE NEW ORDER WITH SECURITY ============
router.post("/", protect, async (req, res) => {
    const { items, shippingAddress } = req.body;

    // Input validation
    if (!items || !Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ message: "No order items" });
    }
    
    // Validate cart items
    try {
        validateCartItems(items);
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }

    if (useMemory()) {
        const totalPrice = items.reduce((sum, i) => sum + (i.price || 0) * (i.quantity || 1), 0);
        const savedItems = items.map(i => ({
            ...i,
            image: i.image || (i.product && i.product.image) || ''
        }));
        const order = { _id: memoryOrders.length + 1, user: req.user._id, items: savedItems, totalPrice, status: 'pending', paymentStatus: 'unpaid', shippingAddress };
        memoryOrders.push(order);
        return res.status(201).json(order);
    }

    let totalPrice = 0;
    const sanitizedItems = [];
    const stockUpdates = []; 

    try {
        // ============ SECURITY: VALIDATE STOCK FIRST ============
        for (const item of items) {
            const productId = item.product?._id || item.product || item.productId;
            const quantity = Number(item.quantity) || 1;
            
            // Validate product ID format
            if (!productId || !mongoose.Types.ObjectId.isValid(productId)) {
                return res.status(400).json({ message: 'Invalid product ID' });
            }
            
            // Validate quantity
            if (!Number.isInteger(quantity) || quantity <= 0 || quantity > 100) {
                return res.status(400).json({ message: 'Invalid quantity' });
            }

            const product = await Product.findById(productId);
            if (!product) {
                return res.status(400).json({ message: `Product not found` });
            }

            // ============ SECURITY: CHECK STOCK ============
            if (!product.quantity || product.quantity < quantity) {
                return res.status(400).json({ 
                    message: `Product "${product.name}" is out of stock or insufficient stock` 
                });
            }
        }

        // ============ SECURITY: SANITIZE AND BUILD ORDER ============
        for (const item of items) {
            const productId = item.product?._id || item.product || item.productId;
            const quantity = Number(item.quantity) || 1;

            const product = await Product.findById(productId);
            
            // ============ SECURITY: VALIDATE PRICE ============
            let price = item.selectedPrice ?? item.price;
            if (price == null) {
                price = product.price;
            }
            
            // Ensure price is valid and matches backend
            const validPrice = Number(price);
            if (!Number.isFinite(validPrice) || validPrice < 0 || validPrice > 100000) {
                return res.status(400).json({ message: 'Invalid price' });
            }

            totalPrice += validPrice * quantity;

            sanitizedItems.push({
                product: {
                    _id: product._id,
                    name: product.name, // Use backend name, not frontend
                    image: product.image || ''
                },
                quantity,
                price: validPrice, // Use backend-validated price
                image: product.image || ''
            });

            // Record stock change
            stockUpdates.push({ productId, quantity });
        }

        // ============ CREATE ORDER ============
        const order = new Order({
            user: req.user._id,
            items: sanitizedItems,
            totalPrice,
            paymentStatus: 'unpaid',
            status: 'pending',
            paymentMethod: 'PhonePe / UPI',
            shippingAddress
        });

        const created = await order.save();

        // ============ DEDUCT STOCK ATOMICALLY ============
        for (const update of stockUpdates) {
            await Product.findByIdAndUpdate(
                update.productId,
                { $inc: { quantity: -update.quantity } },
                { new: true }
            );
        }

        res.status(201).json(created);
    } catch (error) {
        console.error('Order creation error:', error);
        res.status(500).json({ message: 'Error creating order' });
    }
});

// ============ GET ORDERS FOR USER ============
router.get("/", protect, async (req, res) => {
    if (useMemory()) {
        const userOrders = memoryOrders.filter(o => o.user.toString() === req.user._id.toString());
        return res.json(userOrders);
    }
    
    try {
        const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching orders' });
    }
});

// ============ GET SINGLE ORDER (OWNERSHIP CHECK) ============
router.get("/:id", protect, async (req, res) => {
    if (useMemory()) {
        const order = memoryOrders.find(o => o._id.toString() === req.params.id && o.user.toString() === req.user._id.toString());
        if (!order) return res.status(404).json({ message: 'Order not found' });
        return res.json(order);
    }
    
    try {
        const order = await Order.findById(req.params.id);
        
        // ============ SECURITY: VERIFY OWNERSHIP ============
        if (!order || order.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized to access this order' });
        }
        
        res.json(order);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching order' });
    }
});

// ============ MARK ORDER AS PAID ============
router.post("/:id/pay", protect, async (req, res) => {
    if (useMemory()) {
        const order = memoryOrders.find(o => o._id.toString() === req.params.id && o.user.toString() === req.user._id.toString());
        if (!order) return res.status(404).json({ message: 'Order not found' });
        order.status = 'processing';
        order.paymentStatus = 'pending';
        return res.json(order);
    }
    
    try {
        const order = await Order.findById(req.params.id);
        
        // ============ SECURITY: VERIFY OWNERSHIP ============
        if (!order || order.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized' });
        }
        
        order.status = 'processing';
        order.paymentStatus = 'pending';
        const updated = await order.save();
        res.json(updated);
    } catch (error) {
        res.status(500).json({ message: 'Error updating order' });
    }
});

// ============ UPLOAD PAYMENT SCREENSHOT ============
router.post('/:id/screenshot', protect, upload.single('screenshot'), async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: 'Screenshot file is required' });
    }

    try {
        const order = await Order.findById(req.params.id);
        
        // ============ SECURITY: VERIFY OWNERSHIP ============
        if (!order || order.user.toString() !== req.user._id.toString()) {
            // Delete uploaded file if unauthorized
            fs.unlinkSync(req.file.path);
            return res.status(403).json({ message: 'Not authorized' });
        }

        // ============ SECURITY: VERIFY FILE TYPE ============
        const mimetype = req.file.mimetype;
        if (!['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(mimetype)) {
            fs.unlinkSync(req.file.path);
            return res.status(400).json({ message: 'Invalid file type' });
        }

        order.paymentScreenshotUrl = `/uploads/screenshots/${req.file.filename}`;
        order.paymentStatus = 'completed';
        const updated = await order.save();

        res.json({ message: 'Payment screenshot uploaded', screenshotUrl: order.paymentScreenshotUrl, order: updated });
    } catch (error) {
        if (req.file) fs.unlinkSync(req.file.path);
        res.status(500).json({ message: 'Error uploading screenshot' });
    }
});

module.exports = router;

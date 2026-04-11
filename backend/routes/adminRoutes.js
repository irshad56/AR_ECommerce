const express = require('express');
const Product = require('../models/Product');
const Order = require('../models/Order');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

const router = express.Router();

// --- Products Management ---

// @desc    Get all products (Admin view)
router.get('/products', protect, admin, async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @desc    Create a product
router.post('/products', protect, admin, async (req, res) => {
    try {
        const product = new Product(req.body);
        const created = await product.save();
        res.status(201).json(created);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// @desc    Update a product
router.put('/products/:id', protect, admin, async (req, res) => {
    try {
        const prod = await Product.findById(req.params.id);
        if (!prod) return res.status(404).json({ message: 'Product not found' });
        
        Object.assign(prod, req.body);
        const updated = await prod.save();
        res.json(updated);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// @desc    Delete a product
router.delete('/products/:id', protect, admin, async (req, res) => {
    try {
        const prod = await Product.findByIdAndDelete(req.params.id);
        if (!prod) return res.status(404).json({ message: 'Product not found' });
        res.json({ message: 'Product removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// --- Orders & Users Management ---

// @desc    Get all orders with user details
router.get('/orders', protect, admin, async (req, res) => {
    try {
        const orders = await Order.find().populate('user', 'name email phone location');
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @desc    Update order status
router.put('/orders/:id/status', protect, admin, async (req, res) => {
    try {
        const { status } = req.body;
        const order = await Order.findById(req.params.id);
        if (!order) return res.status(404).json({ message: 'Order not found' });
        
        order.status = status;
        const updated = await order.save();
        res.json(updated);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// @desc    Promote a user to admin
router.put('/users/:id/admin', protect, admin, async (req, res) => {
    try {
        const User = require('../models/User');
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ message: 'User not found' });
        
        user.isAdmin = true;
        await user.save();
        res.json({ message: 'User promoted to admin' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;
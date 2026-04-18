const express = require("express");
const mongoose = require("mongoose");
const Order = require("../models/Order");
const Product = require("../models/Product");
const { protect } = require("../middleware/authMiddleware");

// in-memory fallback when DB is unavailable
let memoryOrders = [];
global.memoryOrders = memoryOrders;

function useMemory() {
    return global.useMemoryDB || (mongoose && mongoose.connection && mongoose.connection.readyState !== 1);
}

const router = express.Router();

// create new order
router.post("/", protect, async (req, res) => {
    const { items, shippingAddress } = req.body;

    if (!items || items.length === 0) {
        return res.status(400).json({ message: "No order items" });
    }

    if (useMemory()) {
        const totalPrice = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
        const order = { _id: memoryOrders.length + 1, user: req.user._id, items, totalPrice, status: 'pending', shippingAddress };
        memoryOrders.push(order);
        return res.status(201).json(order);
    }

    // Calculate total price securely from database when possible
    let totalPrice = 0;
    for (const item of items) {
        const productId = item._id || item.product || item.productId;
        let price = item.selectedPrice || item.price;

        if (productId && mongoose.Types.ObjectId.isValid(productId)) {
            const product = await Product.findById(productId);
            if (!product) {
                return res.status(400).json({ message: `Product ${productId} not found` });
            }
            if (price == null) {
                price = product.price;
            }
        }

        if (price == null) {
            return res.status(400).json({ message: 'Order item price is missing' });
        }

        totalPrice += price * item.quantity;
    }

    const order = new Order({
        user: req.user._id,
        items,
        totalPrice,
        shippingAddress
    });

    const created = await order.save();
    res.status(201).json(created);
});

// get orders for logged-in user
router.get("/", protect, async (req, res) => {
    if (useMemory()) {
        const userOrders = memoryOrders.filter(o => o.user.toString() === req.user._id.toString());
        return res.json(userOrders);
    }
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
});

// get single order by id (user must own it)
router.get("/:id", protect, async (req, res) => {
    if (useMemory()) {
        const order = memoryOrders.find(o => o._id.toString() === req.params.id && o.user.toString() === req.user._id.toString());
        if (!order) return res.status(404).json({ message: 'Order not found' });
        return res.json(order);
    }
    const order = await Order.findById(req.params.id);
    if (order && order.user.toString() === req.user._id.toString()) {
        res.json(order);
    } else {
        res.status(404).json({ message: 'Order not found' });
    }
});

// mark order paid/processing (simple mock payment)
router.post("/:id/pay", protect, async (req, res) => {
    if (useMemory()) {
        const order = memoryOrders.find(o => o._id.toString() === req.params.id && o.user.toString() === req.user._id.toString());
        if (!order) return res.status(404).json({ message: 'Order not found' });
        order.status = 'processing';
        return res.json(order);
    }
    const order = await Order.findById(req.params.id);
    if (!order || order.user.toString() !== req.user._id.toString()) {
        return res.status(404).json({ message: 'Order not found' });
    }
    order.status = 'processing';
    const updated = await order.save();
    res.json(updated);
});

module.exports = router;

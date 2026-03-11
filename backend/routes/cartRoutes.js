const express = require('express');
const mongoose = require('mongoose');
const Cart = require('../models/Cart');
const { protect } = require('../middleware/authMiddleware');

// fallback if no DB
const useMemory = global.useMemoryDB || (mongoose && mongoose.connection && mongoose.connection.readyState !== 1);
let memoryCarts = [];

const router = express.Router();

// get cart for user
router.get('/', protect, async (req, res) => {
    if (useMemory) {
        let cart = memoryCarts.find(c => c.user.toString() === req.user._id.toString());
        return res.json(cart || { user: req.user._id, items: [] });
    }
    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
        cart = await Cart.create({ user: req.user._id, items: [] });
    }
    res.json(cart);
});

// update cart (replace items)
router.put('/', protect, async (req, res) => {
    const { items } = req.body;
    if (!items || !Array.isArray(items)) {
        return res.status(400).json({ message: 'Items array required' });
    }
    if (useMemory) {
        let cart = memoryCarts.find(c => c.user.toString() === req.user._id.toString());
        if (!cart) {
            cart = { user: req.user._id, items };
            memoryCarts.push(cart);
        } else {
            cart.items = items;
        }
        return res.json(cart);
    }
    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
        cart = await Cart.create({ user: req.user._id, items });
    } else {
        cart.items = items;
        await cart.save();
    }
    res.json(cart);
});

module.exports = router;
const express = require('express');
const mongoose = require('mongoose');
const Cart = require('../models/Cart');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// Helper to check DB state
const isUsingMemory = () => global.useMemoryDB || (mongoose.connection.readyState !== 1);
let memoryCarts = [];

// @desc    Get user cart
// @route   GET /api/cart
router.get('/', protect, async (req, res) => {
    try {
        if (isUsingMemory()) {
            let cart = memoryCarts.find(c => c.user.toString() === req.user._id.toString());
            return res.json(cart || { user: req.user._id, items: [] });
        }

        let cart = await Cart.findOne({ user: req.user._id });
        if (!cart) {
            cart = await Cart.create({ user: req.user._id, items: [] });
        }
        res.json(cart);
    } catch (error) {
        console.error('Cart fetch error:', error);
        res.status(500).json({ message: "Error fetching cart" });
    }
});

// @desc    Update cart (replace/sync items from frontend)
// @route   PUT /api/cart
router.put('/', protect, async (req, res) => {
    const { items } = req.body;
    if (!items || !Array.isArray(items)) {
        return res.status(400).json({ message: 'Items array required' });
    }

    try {
        if (isUsingMemory()) {
            let cartIndex = memoryCarts.findIndex(c => c.user.toString() === req.user._id.toString());
            if (cartIndex === -1) {
                const newCart = { user: req.user._id, items };
                memoryCarts.push(newCart);
                return res.json(newCart);
            } else {
                memoryCarts[cartIndex].items = items;
                return res.json(memoryCarts[cartIndex]);
            }
        }

        let cart = await Cart.findOne({ user: req.user._id });
        if (!cart) {
            cart = await Cart.create({ user: req.user._id, items });
        } else {
            cart.items = items;
            await cart.save();
        }
        res.json(cart);
    } catch (error) {
        console.error('Cart update error:', error);
        res.status(500).json({ message: "Error updating cart" });
    }
});

module.exports = router;
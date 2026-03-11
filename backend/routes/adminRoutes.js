const express = require('express');
const Product = require('../models/Product');
const Order = require('../models/Order');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

const router = express.Router();

// *** products management ***
router.get('/products', protect, admin, async (req, res) => {
    const products = await Product.find();
    res.json(products);
});

router.post('/products', protect, admin, async (req, res) => {
    const product = new Product(req.body);
    const created = await product.save();
    res.status(201).json(created);
});

router.put('/products/:id', protect, admin, async (req, res) => {
    const prod = await Product.findById(req.params.id);
    if (!prod) return res.status(404).json({ message: 'Product not found' });
    Object.assign(prod, req.body);
    const updated = await prod.save();
    res.json(updated);
});

router.delete('/products/:id', protect, admin, async (req, res) => {
    const prod = await Product.findById(req.params.id);
    if (!prod) return res.status(404).json({ message: 'Product not found' });
    await prod.remove();
    res.json({ message: 'Product removed' });
});

// *** orders management ***
router.get('/orders', protect, admin, async (req, res) => {
    const orders = await Order.find().populate('user', 'name email phone location');
    res.json(orders);
});

// promote a user to admin
router.put('/users/:id/admin', protect, admin, async (req, res) => {
    const User = require('../models/User');
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    user.isAdmin = true;
    await user.save();
    res.json({ message: 'User promoted to admin' });
});

router.put('/orders/:id/status', protect, admin, async (req, res) => {
    const { status } = req.body;
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    order.status = status;
    const updated = await order.save();
    res.json(updated);
});

module.exports = router;
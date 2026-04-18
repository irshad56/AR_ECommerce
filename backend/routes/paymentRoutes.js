const express = require("express");
const crypto = require("crypto");
const mongoose = require("mongoose");
const Razorpay = require("razorpay");
const Order = require("../models/Order");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

function isMongooseOrder(obj) {
    return obj && typeof obj.save === 'function' && typeof obj.toObject === 'function';
}

function persistMemoryOrder(order, orderId) {
    if (!global.memoryOrders || !Array.isArray(global.memoryOrders)) return;
    const idx = global.memoryOrders.findIndex(o => o._id.toString() === orderId.toString());
    if (idx !== -1) {
        global.memoryOrders[idx] = order;
    }
}

// Initialize Razorpay with credentials from .env
if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
    console.error('Razorpay API keys are not configured. Please set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in .env');
}
const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
});

// @desc    Create Razorpay order
// @route   POST /api/payment/create-order
router.post("/create-order", protect, async (req, res) => {
    try {
        const { orderId } = req.body;

        if (!orderId) {
            return res.status(400).json({ message: "Missing orderId" });
        }

        let order = null;
        if (mongoose.Types.ObjectId.isValid(orderId)) {
            order = await Order.findById(orderId);
        }

        if (!order && global.memoryOrders && global.memoryOrders.length) {
            order = global.memoryOrders.find(o => o._id.toString() === orderId.toString());
        }

        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        // Security: Check if user owns this order
        if (order.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "Not authorized" });
        }

        if (order.paymentStatus === "completed") {
            return res.status(400).json({ message: "Payment already completed" });
        }

        const options = {
            amount: Math.round(order.totalPrice * 100), // Razorpay expects paise
            currency: "INR",
            receipt: `receipt_${order._id}`,
        };

        const razorpayOrder = await razorpay.orders.create(options);

        // Update local order with Razorpay ID
        order.razorpayOrderId = razorpayOrder.id;
        if (isMongooseOrder(order)) {
            await order.save();
        } else {
            persistMemoryOrder(order, orderId);
        }

        res.json({
            id: razorpayOrder.id,
            amount: razorpayOrder.amount,
            currency: razorpayOrder.currency,
            key: process.env.RAZORPAY_KEY_ID // Send key to frontend for checkout
        });
    } catch (error) {
        console.error("Razorpay Order Error:", error);
        const message = error.message || "Payment initialization failed";
        res.status(500).json({ message });
    }
});

// @desc    Verify Razorpay signature
// @route   POST /api/payment/verify-payment
router.post("/verify-payment", protect, async (req, res) => {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = req.body;

        if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !orderId) {
            return res.status(400).json({ message: "Missing payment verification fields" });
        }

        const generated_signature = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
            .update(razorpay_order_id + "|" + razorpay_payment_id)
            .digest("hex");

        if (generated_signature !== razorpay_signature) {
            return res.status(400).json({ message: "Invalid payment signature" });
        }

        // Update Order in DB
        let order = null;
        if (mongoose.Types.ObjectId.isValid(orderId)) {
            order = await Order.findById(orderId);
        }

        if (!order && global.memoryOrders && global.memoryOrders.length) {
            order = global.memoryOrders.find(o => o._id.toString() === orderId.toString());
        }

        if (order) {
            order.paymentStatus = "completed";
            order.status = "processing";
            order.paymentId = razorpay_payment_id;
            if (isMongooseOrder(order)) {
                await order.save();
            } else {
                persistMemoryOrder(order, orderId);
            }
            res.json({ success: true, message: "Payment verified successfully" });
        } else {
            res.status(404).json({ message: "Order record not found" });
        }
    } catch (error) {
        res.status(500).json({ message: "Verification failed", error: error.message });
    }
});

module.exports = router;

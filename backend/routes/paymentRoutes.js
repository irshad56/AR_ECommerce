const express = require("express");
const crypto = require("crypto");
const Razorpay = require("razorpay");
const Order = require("../models/Order");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Initialize Razorpay with credentials from .env
const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
});

// @desc    Create Razorpay order
// @route   POST /api/payment/create-order
router.post("/create-order", protect, async (req, res) => {
    try {
        const { orderId } = req.body;
        const order = await Order.findById(orderId);
        
        if (!order) return res.status(404).json({ message: "Order not found" });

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
        await order.save();

        res.json({
            id: razorpayOrder.id,
            amount: razorpayOrder.amount,
            currency: razorpayOrder.currency,
            key: process.env.RAZORPAY_KEY_ID // Send key to frontend for checkout
        });
    } catch (error) {
        console.error("Razorpay Order Error:", error);
        res.status(500).json({ message: "Payment initialization failed" });
    }
});

// @desc    Verify Razorpay signature
// @route   POST /api/payment/verify-payment
router.post("/verify-payment", protect, async (req, res) => {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = req.body;

        const generated_signature = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
            .update(razorpay_order_id + "|" + razorpay_payment_id)
            .digest("hex");

        if (generated_signature !== razorpay_signature) {
            return res.status(400).json({ message: "Invalid payment signature" });
        }

        // Update Order in DB
        const order = await Order.findById(orderId);
        if (order) {
            order.paymentStatus = "completed";
            order.status = "processing";
            order.paymentId = razorpay_payment_id;
            await order.save();
            res.json({ success: true, message: "Payment verified successfully" });
        } else {
            res.status(404).json({ message: "Order record not found" });
        }
    } catch (error) {
        res.status(500).json({ message: "Verification failed", error: error.message });
    }
});

module.exports = router;
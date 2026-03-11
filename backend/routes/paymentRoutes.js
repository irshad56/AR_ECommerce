const express = require("express");
const crypto = require("crypto");
const Razorpay = require("razorpay");
const Order = require("../models/Order");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Initialize Razorpay
const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
});

// Create Razorpay order
router.post("/create-order", protect, async (req, res) => {
    try {
        const { orderId } = req.body;

        // Find the order
        const order = await Order.findById(orderId);
        
        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        // Check if user owns this order
        if (order.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "Not authorized" });
        }

        // Check if payment already completed
        if (order.paymentStatus === "completed") {
            return res.status(400).json({ message: "Payment already completed" });
        }

        // Create Razorpay order
        const razorpayOrder = await razorpay.orders.create({
            amount: Math.round(order.totalPrice * 100), // Convert to paise
            currency: "INR",
            receipt: `order_${orderId}`,
            payment_capture: 1 // Auto-capture payment
        });

        // Update order with Razorpay order ID
        order.razorpayOrderId = razorpayOrder.id;
        order.paymentStatus = "pending";
        await order.save();

        res.json({
            orderId: razorpayOrder.id,
            amount: razorpayOrder.amount,
            currency: razorpayOrder.currency,
            key: process.env.RAZORPAY_KEY_ID
        });
    } catch (error) {
        console.error("Payment creation error:", error);
        res.status(500).json({ message: "Failed to create payment", error: error.message });
    }
});

// Verify payment signature
router.post("/verify-payment", protect, async (req, res) => {
    try {
        const { orderId, razorpayPaymentId, razorpaySignature } = req.body;

        // Find the order
        const order = await Order.findById(orderId);
        
        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        // Check if user owns this order
        if (order.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "Not authorized" });
        }

        // Verify signature
        const body = order.razorpayOrderId + "|" + razorpayPaymentId;
        const expectedSignature = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
            .update(body.toString())
            .digest("hex");

        if (expectedSignature !== razorpaySignature) {
            return res.status(400).json({ message: "Payment verification failed" });
        }

        // Update order with payment details
        order.paymentId = razorpayPaymentId;
        order.razorpaySignature = razorpaySignature;
        order.paymentStatus = "completed";
        order.status = "processing"; // Move to processing after payment
        await order.save();

        res.json({
            message: "Payment verified successfully",
            order: order,
            paymentStatus: "success"
        });
    } catch (error) {
        console.error("Payment verification error:", error);
        res.status(500).json({ message: "Failed to verify payment", error: error.message });
    }
});

// Handle payment failure
router.post("/payment-failed", protect, async (req, res) => {
    try {
        const { orderId } = req.body;

        const order = await Order.findById(orderId);
        
        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        if (order.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "Not authorized" });
        }

        order.paymentStatus = "failed";
        order.status = "cancelled";
        await order.save();

        res.json({ message: "Order cancelled", order: order });
    } catch (error) {
        console.error("Payment failure handling error:", error);
        res.status(500).json({ message: "Failed to handle payment failure", error: error.message });
    }
});

// Get Razorpay key (for frontend)
router.get("/get-key", (req, res) => {
    res.json({ key: process.env.RAZORPAY_KEY_ID });
});

module.exports = router;

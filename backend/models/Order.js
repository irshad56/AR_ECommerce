const mongoose = require('mongoose');

const orderItemSchema = mongoose.Schema({
    product: { type: mongoose.Schema.Types.Mixed, required: true },
    quantity: { type: Number, required: true, default: 1 },
    price: { type: Number, required: true } // store price at time of order
});

const orderSchema = mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    items: [orderItemSchema],
    totalPrice: { type: Number, required: true },
    status: { type: String, enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'], default: 'pending' },
    paymentStatus: { type: String, enum: ['unpaid', 'pending', 'completed', 'failed'], default: 'unpaid' },
    paymentId: String, // Razorpay payment ID
    razorpayOrderId: String, // Razorpay order ID
    razorpaySignature: String, // Razorpay signature for verification
    paymentScreenshotUrl: String,
    paymentMethod: { type: String, default: 'PhonePe / UPI' },
    shippingAddress: {
        address: String,
        city: String,
        postalCode: String,
        country: String
    }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
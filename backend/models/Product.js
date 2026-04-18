const mongoose = require("mongoose");

const productSchema = mongoose.Schema({
    name: { type: String, required: true },
    category: { type: String, required: true },
    price: { type: Number, required: true }, // Default/Base price
    prices: { type: mongoose.Schema.Types.Mixed }, // e.g., { "500g": 200, "1kg": 350 }
    quantity: { type: Number, default: 0 },
    image: { type: String, required: false },
    description: { type: String }
}, { timestamps: true });

module.exports = mongoose.model("Product", productSchema);
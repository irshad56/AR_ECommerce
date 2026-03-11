const mongoose = require("mongoose");

const productSchema = mongoose.Schema({
    name: String,
    category: String,
    price: Number,           // simple single price
    prices: mongoose.Schema.Types.Mixed, // optional map of weights to price
    image: String
}, { timestamps: true });

module.exports = mongoose.model("Product", productSchema);

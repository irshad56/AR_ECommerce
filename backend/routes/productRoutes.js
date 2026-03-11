const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");

// memory fallback
const useMemory = global.useMemoryDB || (mongoose && mongoose.connection && mongoose.connection.readyState !== 1);
let memoryProducts = [];

const router = express.Router();

// Get all products
router.get("/", async (req, res) => {
    if (useMemory) {
        return res.json(memoryProducts);
    }
    const products = await Product.find();
    res.json(products);
});

// Add product
router.post("/", async (req, res) => {
    if (useMemory) {
        const prod = { _id: memoryProducts.length + 1, ...req.body };
        memoryProducts.push(prod);
        return res.json(prod);
    }
    const product = new Product(req.body);
    const saved = await product.save();
    res.json(saved);
});

module.exports = router;

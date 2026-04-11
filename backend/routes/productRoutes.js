const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");

const router = express.Router();

// Helper to check DB state
const isUsingMemory = () => global.useMemoryDB || mongoose.connection.readyState !== 1;
let memoryProducts = [];

// @desc    Get all products
// @route   GET /api/products
router.get("/", async (req, res) => {
    try {
        if (isUsingMemory()) {
            return res.json(memoryProducts);
        }
        const products = await Product.find({});
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: "Error fetching products" });
    }
});

// @desc    Add a product
// @route   POST /api/products
router.post("/", async (req, res) => {
    try {
        if (isUsingMemory()) {
            const prod = { _id: new mongoose.Types.ObjectId().toString(), ...req.body };
            memoryProducts.push(prod);
            return res.status(201).json(prod);
        }
        const product = new Product(req.body);
        const saved = await product.save();
        res.status(201).json(saved);
    } catch (error) {
        res.status(400).json({ message: "Error adding product", error: error.message });
    }
});

module.exports = router;
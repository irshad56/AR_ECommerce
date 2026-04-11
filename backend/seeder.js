const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

async function seed() {
    if (!process.env.MONGO_URI) {
        console.error('MONGO_URI not defined, aborting seed.');
        process.exit(1);
    }

    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to DB for seeding.');

    // optionally clear existing products
    await Product.deleteMany({});
    console.log('Cleared products collection.');

    const products = require('./data/products');
    // Add default price as the minimum price from prices object
    products.forEach(p => {
        const prices = Object.values(p.prices);
        p.price = Math.min(...prices);
    });
    const inserted = await Product.insertMany(products);
    console.log(`Inserted ${inserted.length} products.`);

    // optionally create an admin user if credentials provided
    if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASS) {
        const bcrypt = require('bcryptjs');
        const User = require('./models/User');
        const existing = await User.findOne({ email: process.env.ADMIN_EMAIL });
        if (!existing) {
            const hashed = await bcrypt.hash(process.env.ADMIN_PASS, 10);
            await User.create({ name: 'admin', email: process.env.ADMIN_EMAIL, password: hashed, isAdmin: true });
            console.log('Created admin user', process.env.ADMIN_EMAIL);
        } else {
            console.log('Admin user already exists');
        }
    }

    mongoose.disconnect();
    process.exit();
}

seed().catch(err => {
    console.error('Seeding failed:', err);
    process.exit(1);
});

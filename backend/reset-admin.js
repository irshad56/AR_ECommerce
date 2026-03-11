const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
require('dotenv').config();

async function resetAdmin() {
    if (!process.env.MONGO_URI) {
        console.error('MONGO_URI not defined, aborting.');
        process.exit(1);
    }

    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to DB.');

        // Delete existing admin
        const deleted = await User.deleteOne({ email: process.env.ADMIN_EMAIL });
        console.log(`Deleted ${deleted.deletedCount} existing admin user(s).`);

        // Create new admin with fresh password hash
        const hashed = await bcrypt.hash(process.env.ADMIN_PASS, 10);
        const admin = await User.create({
            name: 'admin',
            email: process.env.ADMIN_EMAIL,
            password: hashed,
            isAdmin: true
        });
        console.log('Created fresh admin user:', admin.email);

        mongoose.disconnect();
        process.exit(0);
    } catch (err) {
        console.error('Error:', err);
        process.exit(1);
    }
}

resetAdmin();

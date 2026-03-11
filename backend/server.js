const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config({ path: __dirname + '/.env' });

// establish database connection first, then ensure there's an admin user
connectDB()
  .then(() => {
    // lazy-load here so mongoose models are available
    const User = require('./models/User');
    const bcrypt = require('bcryptjs');

    async function ensureAdmin() {
      if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASS) {
        const existing = await User.findOne({ email: process.env.ADMIN_EMAIL });
        if (!existing) {
          const hashed = await bcrypt.hash(process.env.ADMIN_PASS, 10);
          await User.create({
            name: 'admin',
            email: process.env.ADMIN_EMAIL,
            password: hashed,
            isAdmin: true
          });
          console.log('Auto-created admin user', process.env.ADMIN_EMAIL);
        }
      }
    }

    ensureAdmin().catch(err => console.error('admin init failed', err));
  })
  .catch(err => {    console.error('Database connection failed', err);
  });

const app = express();

const fs = require('fs');
const path = require('path');

// Enhanced CORS configuration to allow access from any origin
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: false
}));
app.use(express.json());

// serve frontend static files
app.use(express.static(path.join(__dirname, '..', 'frontend')));

app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/products", require("./routes/productRoutes"));

// cart route (user-specific)
const cartRoutePath = __dirname + '/routes/cartRoutes.js';
if (fs.existsSync(cartRoutePath)) {
    app.use('/api/cart', require('./routes/cartRoutes'));
} else {
    console.warn('Warning: cart route not found at ./routes/cartRoutes.js — skipping /api/cart');
}

// orders route only if file exists (some setups may not include it)
const ordersRoutePath = __dirname + '/routes/orderRoutes.js';
if (fs.existsSync(ordersRoutePath)) {
    app.use('/api/orders', require('./routes/orderRoutes'));
} else {
    console.warn('Warning: orders route not found at ./routes/orderRoutes.js — skipping /api/orders');
}

// payment routes (Razorpay integration)
const paymentRoutePath = __dirname + '/routes/paymentRoutes.js';
if (fs.existsSync(paymentRoutePath)) {
    app.use('/api/payment', require('./routes/paymentRoutes'));
} else {
    console.warn('Warning: payment route not found at ./routes/paymentRoutes.js — skipping /api/payment');
}

// admin API (manages products & orders)
const adminRoutePath = __dirname + '/routes/adminRoutes.js';
if (fs.existsSync(adminRoutePath)) {
    app.use('/api/admin', require('./routes/adminRoutes'));
} else {
    console.warn('Warning: admin route not found at ./routes/adminRoutes.js — skipping /api/admin');
}

// admin authentication endpoint
// (this route is effectively the same as POST /api/users/login but kept for
// backwards compatibility; it simply reuses the logic from userRoutes)
const adminAuthPath = __dirname + '/routes/adminAuth.js';
if (fs.existsSync(adminAuthPath)) {
    app.use('/api/admin', require('./routes/adminAuth'));
}

app.get("/", (req, res) => {
    // serve frontend index if available
    const indexPath = path.join(__dirname, '..', 'frontend', 'index.html');
    if (fs.existsSync(indexPath)) return res.sendFile(indexPath);
    res.send("Andhra Ruchulu API Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, '0.0.0.0', () => {
    const os = require('os');
    const interfaces = os.networkInterfaces();
    let ipAddress = 'localhost';
    
    for (const name of Object.keys(interfaces)) {
        for (const iface of interfaces[name]) {
            if (iface.family === 'IPv4' && !iface.internal) {
                ipAddress = iface.address;
                break;
            }
        }
    }
    
    console.log(`Server running on port ${PORT}`);
    console.log(`Access via: http://localhost:${PORT}`);
    console.log(`Access via: http://${ipAddress}:${PORT}`);
});

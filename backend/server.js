const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const dotenv = require("dotenv");
const path = require("path");
const fs = require("fs");
const connectDB = require("./config/db");

dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();

// --- PHASE 1: SECURITY MIDDLEWARE ---
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            scriptSrc: ["'self'", 'https://checkout.razorpay.com', 'https://cdn.razorpay.com'],
            scriptSrcElem: ["'self'", 'https://checkout.razorpay.com', 'https://cdn.razorpay.com'],
            styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
            styleSrcElem: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
            fontSrc: ["'self'", 'https://fonts.gstatic.com'],
            imgSrc: ["'self'", 'data:'],
            connectSrc: ["'self'", 'https://checkout.razorpay.com', 'http://localhost:5000', 'https://api.razorpay.com'],
            frameSrc: ["'self'", 'https://checkout.razorpay.com', 'https://api.razorpay.com'],
            frameSrcElem: ["'self'", 'https://checkout.razorpay.com', 'https://api.razorpay.com'],
            objectSrc: ["'none'"],
        },
    },
}));
app.use(express.json()); 

// Rate Limiting
const limiter = rateLimit({
    windowMs: 10 * 60 * 1000, 
    max: 100, 
    message: "Too many requests from this IP, please try again after 10 minutes"
});
app.use("/api/", limiter);

// Enhanced CORS
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: false
}));

// --- DATABASE & ADMIN INIT ---
connectDB()
    .then(() => {
        const User = require('./models/User');
        const bcrypt = require('bcryptjs');

        async function ensureAdmin() {
            if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASS) {
                const existing = await User.findOne({ email: process.env.ADMIN_EMAIL });
                if (!existing) {
                    const hashed = await bcrypt.hash(process.env.ADMIN_PASS, 10);
                    await User.create({
                        name: 'Admin',
                        email: process.env.ADMIN_EMAIL,
                        password: hashed,
                        isAdmin: true
                    });
                    console.log('Auto-created admin user:', process.env.ADMIN_EMAIL);
                }
            }
        }
        ensureAdmin().catch(err => console.error('Admin init failed', err));
    })
    .catch(err => console.error('Database connection failed', err));

// --- ROUTES ---
app.use(express.static(path.join(__dirname, '..', 'frontend')));

app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/products", require("./routes/productRoutes"));

const routes = [
    { path: '/api/cart', file: './routes/cartRoutes.js' },
    { path: '/api/orders', file: './routes/orderRoutes.js' },
    { path: '/api/payment', file: './routes/paymentRoutes.js' },
    { path: '/api/admin', file: './routes/adminRoutes.js' }
];

routes.forEach(route => {
    const fullPath = path.join(__dirname, route.file);
    if (fs.existsSync(fullPath)) {
        app.use(route.path, require(route.file));
    } else {
        console.warn(`Warning: Route file ${route.file} not found.`);
    }
});

app.get("/", (req, res) => {
    const indexPath = path.join(__dirname, '..', 'frontend', 'index.html');
    if (fs.existsSync(indexPath)) return res.sendFile(indexPath);
    res.send("Andhra Ruchulu API Running...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Local access: http://localhost:${PORT}`);
});

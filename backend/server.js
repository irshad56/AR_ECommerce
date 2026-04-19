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

// ============ SECURITY: INPUT SIZE LIMITS ============
app.use(express.json({ limit: '10kb' })); // Limit request body size
app.use(express.urlencoded({ limit: '10kb', extended: false }));

// ============ SECURITY: HELMET MIDDLEWARE ============
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            scriptSrc: ["'self'", "'unsafe-inline'", 'https://cdnjs.cloudflare.com', 'https://code.jquery.com'],
            scriptSrcElem: ["'self'", "'unsafe-inline'", 'https://cdnjs.cloudflare.com', 'https://code.jquery.com'],
            styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com', 'https://cdnjs.cloudflare.com'],
            styleSrcElem: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com', 'https://cdnjs.cloudflare.com'],
            fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
            imgSrc: ["'self'", "data:", "blob:", "https:", "http:"],
            mediaSrc: ["'self'", "https:", "http:"],
            connectSrc: ["'self'", 'http://localhost:5000', 'http://127.0.0.1:5000', "https:"],
            frameSrc: ["'self'"],
            objectSrc: ["'none'"],
            upgradeInsecureRequests: [],
            baseUri: ["'self'"],
            formAction: ["'self'"],
        },
    },
    hsts: {
        maxAge: 31536000, // 1 year
        includeSubDomains: true,
        preload: true
    },
    referrerPolicy: { policy: "strict-origin-when-cross-origin" },
    noSniff: true,
    xssFilter: true,
    frameguard: { action: "deny" }
}));

// ============ SECURITY: ADDITIONAL HEADERS ============
app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('X-XSS-Protection', '1; mode=block');
    res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    // CSP is handled by helmet middleware above - do not set it manually here
    next();
});

// ============ SECURITY: RATE LIMITING ============
// Global rate limiter
const globalLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, 
    max: 100,
    message: "Too many requests, please try again later"
});

// Auth endpoints - stricter limits
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5,
    message: "Too many login/register attempts, try again in 15 minutes",
    skipSuccessfulRequests: true
});

// API endpoints
const apiLimiter = rateLimit({
    windowMs: 10 * 60 * 1000,
    max: 50,
    message: "Too many API requests, please try again later"
});

app.use("/api/", globalLimiter);
app.use("/api/users/login", authLimiter);
app.use("/api/users/register", authLimiter);
app.use("/api/users/forgot-password", authLimiter);

// ============ SECURITY: CORS WITH RESTRICTED ORIGINS ============
const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:3000', 'http://localhost:5000'];
app.use(cors({
    origin: function(origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
    maxAge: 3600
}));

// --- USER-UPLOADED FILE STORAGE ---
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// --- DATABASE & ADMIN INIT ---
connectDB()
    .then(() => {
        const User = require('./models/User');

        async function ensureAdmin() {
            if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASS) {
                const existing = await User.findOne({ email: process.env.ADMIN_EMAIL });

                if (!existing) {
                    await User.create({
                        name: 'Admin',
                        email: process.env.ADMIN_EMAIL,
                        password: process.env.ADMIN_PASS, 
                        isAdmin: true
                    });

                    console.log('✅ Auto-created admin user:', process.env.ADMIN_EMAIL);
                }
            }
        }

        ensureAdmin().catch(err => console.error('Admin init failed', err));
    })
    .catch(err => console.error('Database connection failed', err));

// --- API ROUTES ---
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

// --- STATIC FILES & FRONTEND ---
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// ROOT ROUTE
app.get("/", (req, res) => {
    const indexPath = path.join(__dirname, '..', 'frontend', 'index.html');
    if (fs.existsSync(indexPath)) return res.sendFile(indexPath);
    res.send("Andhra Ruchulu API Running...");
});

// CATCH-ALL FOR SPA
app.get(/^(?!\/api).+/, (req, res) => {
    const indexPath = path.join(__dirname, '..', 'frontend', 'index.html');
    if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
    } else {
        res.status(404).send("Frontend build not found.");
    }
});

// ============ ERROR HANDLING ============
app.use((err, req, res, next) => {
    console.error('Error:', err.message);
    if (err.message === 'Not allowed by CORS') {
        return res.status(403).json({ message: 'CORS policy violation' });
    }
    res.status(500).json({ message: 'Internal server error' });
});

// --- START SERVER ---
const PORT = process.env.PORT || 5000;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`🔗 Local access: http://localhost:${PORT}`);
});
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const nodemailer = require("nodemailer");
const User = require("../models/User");
const { 
    validatePasswordStrength, 
    sanitizeInput, 
    isValidEmail, 
    isValidPhone,
    isValidName,
    preventInjection 
} = require("../middleware/securityUtils");

const router = express.Router();

// ============ REGISTER ============
router.post("/register", async (req, res) => {
    try {
        let { name, email, phone, location, password } = req.body;
        
        // Input validation
        if (!name || !email || !password) {
            return res.status(400).json({ message: 'Missing required fields' });
        }
        
        // Sanitize inputs
        name = sanitizeInput(name);
        email = sanitizeInput(email).toLowerCase();
        location = sanitizeInput(location);
        
        // Validate email format
        if (!isValidEmail(email)) {
            return res.status(400).json({ message: 'Invalid email format' });
        }
        
        // Validate phone if provided
        if (phone && !isValidPhone(phone)) {
            return res.status(400).json({ message: 'Invalid phone number format' });
        }
        
        // Validate name
        if (!isValidName(name)) {
            return res.status(400).json({ message: 'Invalid name format' });
        }
        
        // Validate password strength
        const passwordErrors = validatePasswordStrength(password);
        if (passwordErrors.length > 0) {
            return res.status(400).json({ 
                message: 'Password does not meet requirements',
                requirements: passwordErrors 
            });
        }
        
        // Prevent injection attacks
        try {
            preventInjection(email);
            preventInjection(name);
        } catch (error) {
            return res.status(400).json({ message: 'Invalid input detected' });
        }
        
        // Check if user exists
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: "User already exists" });
        }
        
        // Create user with hashed password
        const user = await User.create({ name, email, phone, location, password });
        
        // Generate token
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET || 'fallback_secret',
            { expiresIn: '7d' }
        );
        
        res.status(201).json({ 
            _id: user._id, 
            name: user.name, 
            email: user.email,
            token: token
        });
    } catch (error) {
        console.error('Register error:', error);
        res.status(500).json({ message: 'Registration failed' });
    }
});

// ============ LOGIN ============
router.post("/login", async (req, res) => {
    try {
        let { identifier, email, password } = req.body;
        identifier = identifier || email;
        
        // Input validation
        if (!identifier || !password) {
            return res.status(400).json({ message: 'Email/phone and password required' });
        }
        
        // Sanitize input
        identifier = sanitizeInput(identifier).toLowerCase();
        
        // Prevent injection attacks
        try {
            preventInjection(identifier);
        } catch (error) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        
        // Find user
        const user = await User.findOne({ 
            $or: [
                { email: identifier }, 
                { phone: identifier.replace(/\D/g, '') }
            ] 
        });
        
        if (!user) {
            return res.status(401).json({ message: "Invalid credentials" });
        }
        
        // Verify password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid credentials" });
        }
        
        // Generate secure token
        const token = jwt.sign(
            { id: user._id }, 
            process.env.JWT_SECRET || 'fallback_secret', 
            { expiresIn: "7d" }
        );

        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            location: user.location,
            isAdmin: user.isAdmin,
            token: token
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: "Login failed" });
    }
});

// ============ FORGOT PASSWORD ============
router.post("/forgot-password", async (req, res) => {
    try {
        let { email, phone } = req.body;
        const identifier = email || phone;

        // Input validation
        if (!identifier) {
            return res.status(400).json({ message: 'Email or phone required' });
        }

        // Sanitize input
        const sanitized = sanitizeInput(identifier).toLowerCase();

        // Prevent injection attacks
        try {
            preventInjection(sanitized);
        } catch (error) {
            return res.status(400).json({ message: 'Invalid input' });
        }

        // Find user
        const user = await User.findOne({
            $or: [
                { email: sanitized },
                { phone: sanitized.replace(/\D/g, '') }
            ]
        });

        // Security: Don't reveal if user exists or not
        if (!user) {
            return res.status(200).json({
                message: 'If an account exists with that email/phone, a reset link has been sent.',
                token: undefined
            });
        }

        const resetToken = crypto.randomBytes(32).toString('hex');
        const resetTokenHash = crypto.createHash('sha256').update(resetToken).digest('hex');

        user.resetPasswordToken = resetTokenHash;
        user.resetPasswordExpires = new Date(Date.now() + 60 * 60 * 1000);
        await user.save();

        const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5000';
        const resetLink = `${frontendUrl}/reset-password.html?token=${resetToken}`;

        let emailSent = false;
        if (process.env.EMAIL_HOST && process.env.EMAIL_USER && process.env.EMAIL_PASS) {
            const transporter = nodemailer.createTransport({
                host: process.env.EMAIL_HOST,
                port: Number(process.env.EMAIL_PORT) || 587,
                secure: process.env.EMAIL_SECURE === 'true',
                auth: {
                    user: process.env.EMAIL_USER,
                    pass: process.env.EMAIL_PASS
                }
            });

            const mailOptions = {
                from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
                to: user.email,
                subject: 'RK Andhra Ruchulu Password Reset',
                html: `
                    <p>Hello ${user.name},</p>
                    <p>We received a request to reset your password. Click the link below to reset it:</p>
                    <p><a href="${resetLink}">${resetLink}</a></p>
                    <p>This link expires in 1 hour.</p>
                    <p>If you did not request this, please ignore this email.</p>
                `
            };

            await transporter.sendMail(mailOptions);
            emailSent = true;
        }

        const isDevelopment = process.env.NODE_ENV !== 'production';

        res.json({
            message: 'If an account exists with that email/phone, a reset link has been sent.',
            resetLink: isDevelopment || !emailSent ? resetLink : undefined,
            token: isDevelopment ? resetToken : undefined
        });
    } catch (error) {
        console.error('Forgot password error:', error);
        res.status(500).json({ message: 'Server error: ' + error.message });
    }
});

// ============ RESET PASSWORD ============
router.post("/reset-password", async (req, res) => {
    try {
        const { token, password } = req.body;
        if (!token || !password) {
            return res.status(400).json({ message: 'Token and new password required' });
        }

        // Validate password strength
        const passwordErrors = validatePasswordStrength(password);
        if (passwordErrors.length > 0) {
            return res.status(400).json({ 
                message: 'Password does not meet requirements',
                requirements: passwordErrors 
            });
        }

        // Hash the token to compare with stored hash
        const tokenHash = crypto.createHash('sha256').update(token).digest('hex');

        // Find user with valid reset token
        const user = await User.findOne({
            resetPasswordToken: tokenHash,
            resetPasswordExpires: { $gt: new Date() } // Token not expired
        });

        if (!user) {
            return res.status(400).json({ message: 'Reset token is invalid or has expired' });
        }

        // Update password and clear reset fields
        user.password = password;
        user.resetPasswordToken = undefined;
        user.resetPasswordExpires = undefined;
        await user.save();

        res.json({ message: 'Password reset successful! You can now login with your new password.' });
    } catch (error) {
        console.error('Reset password error:', error);
        res.status(500).json({ message: 'Server error: ' + error.message });
    }
});

module.exports = router;
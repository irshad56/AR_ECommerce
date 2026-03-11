const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const crypto = require("crypto");
const User = require("../models/User");

// in-memory store used when Mongo connection is unavailable
let memoryUsers = [];

const router = express.Router();

// Helper to check if we should use memory DB
const checkUseMemory = () => {
    return global.useMemoryDB || (mongoose && mongoose.connection && mongoose.connection.readyState !== 1);
};

// Helper: send email using nodemailer if configured
async function sendEmail(to, subject, text, html) {
    try {
        const nodemailer = require('nodemailer');
        if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) return false;
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });
        await transporter.sendMail({ from: process.env.EMAIL_USER, to, subject, text, html });
        return true;
    } catch (e) {
        console.error('Email send failed', e);
        return false;
    }
}

// Helper: send SMS via Twilio if configured
async function sendSMS(to, body) {
    try {
        if (!process.env.TWILIO_ACCOUNT_SID || !process.env.TWILIO_AUTH_TOKEN || !process.env.TWILIO_FROM) return false;
        const twilio = require('twilio')(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
        await twilio.messages.create({ from: process.env.TWILIO_FROM, to, body });
        return true;
    } catch (e) {
        console.error('SMS send failed', e);
        return false;
    }
}

// REGISTER
router.post("/register", async (req, res) => {
    console.log('[REGISTER] body received', req.body);
    const { name, email, phone, location, password } = req.body;
    const useMemory = checkUseMemory();

    if (!name || !email || !password) return res.status(400).json({ message: 'Missing required fields' });

    if (useMemory) {
        if (memoryUsers.find(u => u.email === email)) {
            return res.status(400).json({ message: "User already exists" });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = { _id: memoryUsers.length + 1, name, email, phone, location, password: hashedPassword };
        memoryUsers.push(user);
        return res.json(user);
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
        return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
        name,
        email,
        phone,
        location,
        password: hashedPassword
    });

    res.json({ _id: user._id, name: user.name, email: user.email, phone: user.phone, location: user.location });
});

// LOGIN (accepts email or phone via `identifier` or legacy `email`)
router.post("/login", async (req, res) => {
    try {
        const identifier = req.body.identifier || req.body.email;
        const password = req.body.password;
        const useMemory = checkUseMemory();
        console.log('[LOGIN] Attempt with identifier:', identifier ? identifier.substring(0, 5) + '...' : 'empty', 'useMemory:', useMemory);

        if (!identifier || !password) {
            return res.status(400).json({ message: 'Email/Phone and password required' });
        }

        if (useMemory) {
            console.log('[LOGIN] Using in-memory database');
            const user = memoryUsers.find(u => u.email === identifier || u.phone === identifier);
            if (user) {
                const passwordMatch = await bcrypt.compare(password, user.password);
                if (passwordMatch) {
                    if (req.body.location) {
                        user.location = req.body.location;
                    }
                    return res.json({
                        _id: user._id,
                        name: user.name,
                        email: user.email,
                        phone: user.phone,
                        location: user.location,
                        isAdmin: user.isAdmin || false,
                        token: ""
                    });
                }
            }
            return res.status(401).json({ message: "Invalid email/phone or password" });
        }

        const user = await User.findOne({ $or: [{ email: identifier }, { phone: identifier }] });
        console.log('[LOGIN] User found:', !!user, 'Identifier type:', identifier.includes('@') ? 'email' : 'phone');

        if (!user) {
            console.log('[LOGIN] User not found');
            return res.status(401).json({ message: "Invalid email/phone or password" });
        }

        let passwordMatch = false;
        try {
            passwordMatch = await bcrypt.compare(password, user.password);
        } catch (bcryptErr) {
            console.error('[LOGIN] Bcrypt error:', bcryptErr.message);
            return res.status(500).json({ message: "Authentication error" });
        }

        console.log('[LOGIN] Password match:', passwordMatch);

        if (passwordMatch) {
            // persist location if user provided one during login
            if (req.body.location && req.body.location !== user.location) {
                user.location = req.body.location;
                await user.save();
            }
            const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'default_secret', {
                expiresIn: "30d"
            });
            return res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                location: user.location,
                isAdmin: user.isAdmin || false,
                token: token
            });
        } else {
            return res.status(401).json({ message: "Invalid email/phone or password" });
        }
    } catch (error) {
        console.error('[LOGIN] Server error:', error);
        res.status(500).json({ message: "Server error during login" });
    }
});

// FORGOT PASSWORD - sends a reset token via email or SMS
router.post('/forgot-password', async (req, res) => {
    try {
        const identifier = req.body.identifier;
        if (!identifier) return res.status(400).json({ message: 'Identifier required' });

        const useMemory = checkUseMemory();

        let user;
        if (useMemory) {
            user = memoryUsers.find(u => u.email === identifier || u.phone === identifier);
            if (!user) return res.json({ message: 'If the account exists, a reset message was sent' });
            user.resetPasswordToken = crypto.randomBytes(20).toString('hex');
            user.resetPasswordExpires = Date.now() + 3600000;
            // In memory mode, show the token for development
            return res.json({ 
                message: 'Reset token created (check console for token)', 
                token: user.resetPasswordToken,
                success: true 
            });
        }

        user = await User.findOne({ $or: [{ email: identifier }, { phone: identifier }] });
        if (!user) {
            // Don't reveal if user exists or not
            return res.json({ 
                message: 'If an account exists with that email/phone, a reset token has been sent', 
                success: false 
            });
        }

        const token = crypto.randomBytes(20).toString('hex');
        user.resetPasswordToken = token;
        user.resetPasswordExpires = Date.now() + 3600000; // 1 hour
        await user.save();

        // Try to send email, but don't fail if email service is not configured
        let sentVia = [];
        try {
            const resetLink = `${req.protocol}://${req.get('host')}/reset-password.html?token=${token}`;
            const emailSent = user.email ? await sendEmail(user.email, 'Password Reset', `Use this token to reset your password: ${token}`, `<p>Click <a href="${resetLink}">here</a> to reset your password.</p>`) : false;
            if (emailSent) sentVia.push('email');
        } catch (emailErr) {
            console.error('Email send error:', emailErr.message);
        }

        try {
            const smsSent = user.phone ? await sendSMS(user.phone, `Password reset token: ${token}`) : false;
            if (smsSent) sentVia.push('sms');
        } catch (smsErr) {
            console.error('SMS send error:', smsErr.message);
        }

        // Return success even if email/SMS not configured - in dev mode show token
        res.json({ 
            message: sentVia.length > 0 
                ? `Reset token sent via ${sentVia.join(' and ')}`
                : 'Reset token created. Check your email/SMS or use the token provided',
            token: process.env.NODE_ENV === 'development' ? token : undefined,
            success: true
        });
    } catch (error) {
        console.error('Forgot password error:', error);
        res.status(500).json({ 
            message: 'An error occurred while processing your request',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined,
            success: false
        });
    }
});

// RESET PASSWORD - accept token + new password
router.post('/reset-password', async (req, res) => {
    const { token, password } = req.body;
    if (!token || !password) return res.status(400).json({ message: 'Token and new password required' });

    const useMemory = checkUseMemory();

    if (useMemory) {
        const user = memoryUsers.find(u => u.resetPasswordToken === token && u.resetPasswordExpires > Date.now());
        if (!user) return res.status(400).json({ message: 'Invalid or expired token' });
        user.password = await bcrypt.hash(password, 10);
        user.resetPasswordToken = undefined;
        user.resetPasswordExpires = undefined;
        return res.json({ message: 'Password reset (memory mode)' });
    }

    const user = await User.findOne({ resetPasswordToken: token, resetPasswordExpires: { $gt: Date.now() } });
    if (!user) return res.status(400).json({ message: 'Invalid or expired token' });

    user.password = await bcrypt.hash(password, 10);
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    res.json({ message: 'Password has been reset successfully' });
});

module.exports = router;

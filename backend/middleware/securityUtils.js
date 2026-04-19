/**
 * Security Utilities Module
 * Provides input validation, sanitization, and security checks
 */

// ============ PASSWORD STRENGTH VALIDATION ============
function validatePasswordStrength(password) {
    const errors = [];
    
    // Minimum length of 8 characters
    if (password.length < 8) {
        errors.push('Password must be at least 8 characters long');
    }
    
    // Must contain at least one uppercase letter
    if (!/[A-Z]/.test(password)) {
        errors.push('Password must contain at least one uppercase letter (A-Z)');
    }
    
    // Must contain at least one lowercase letter
    if (!/[a-z]/.test(password)) {
        errors.push('Password must contain at least one lowercase letter (a-z)');
    }
    
    // Must contain at least one number
    if (!/[0-9]/.test(password)) {
        errors.push('Password must contain at least one number (0-9)');
    }
    
    // Must contain at least one special character
    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
        errors.push('Password must contain at least one special character (!@#$%^&*()_+-=)');
    }
    
    // Should not contain the user's name or email
    return errors;
}

// ============ INPUT SANITIZATION ============
function sanitizeInput(input) {
    if (typeof input !== 'string') return input;
    
    // Remove potentially dangerous characters
    return input
        .replace(/[<>\"']/g, '') // Remove HTML/script tags
        .trim();
}

// ============ EMAIL VALIDATION ============
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email) && email.length <= 100;
}

// ============ PHONE VALIDATION ============
function isValidPhone(phone) {
    const phoneRegex = /^[0-9]{10,15}$/;
    return phoneRegex.test(phone.replace(/\D/g, ''));
}

// ============ NAME VALIDATION ============
function isValidName(name) {
    return name && name.length >= 2 && name.length <= 100 && /^[a-zA-Z\s'-]*$/.test(name);
}

// ============ PREVENT INJECTION ATTACKS ============
function preventInjection(input) {
    if (typeof input !== 'string') return input;
    
    // Check for common SQL injection patterns
    const injectionPatterns = [
        /(\b(SELECT|INSERT|UPDATE|DELETE|DROP|CREATE|ALTER)\b)/gi,
        /('|--|;|\/\*|\*\/|xp_|sp_)/gi,
        /(\$\{.*?\})/g // Template injection
    ];
    
    for (let pattern of injectionPatterns) {
        if (pattern.test(input)) {
            throw new Error('Invalid input detected');
        }
    }
    
    return input;
}

// ============ VALIDATE CART ITEMS ============
function validateCartItems(items) {
    if (!Array.isArray(items) || items.length === 0) {
        throw new Error('Invalid cart items');
    }
    
    for (const item of items) {
        if (!item.productId && !item.product && !item.product?._id) {
            throw new Error('Invalid product in cart');
        }
        
        const quantity = Number(item.quantity);
        if (!Number.isInteger(quantity) || quantity <= 0 || quantity > 100) {
            throw new Error('Invalid quantity. Must be between 1 and 100');
        }
        
        const price = Number(item.price);
        if (!Number.isFinite(price) || price < 0 || price > 100000) {
            throw new Error('Invalid price. Must be between 0 and 100000');
        }
    }
    
    return true;
}

// ============ PREVENT UNAUTHORIZED PRODUCT MODIFICATIONS ============
function validateProductUpdate(data) {
    const errors = [];
    
    if (data.price !== undefined) {
        const price = Number(data.price);
        if (!Number.isFinite(price) || price < 0 || price > 100000) {
            errors.push('Invalid price');
        }
    }
    
    if (data.quantity !== undefined) {
        const quantity = Number(data.quantity);
        if (!Number.isInteger(quantity) || quantity < 0 || quantity > 10000) {
            errors.push('Invalid quantity');
        }
    }
    
    if (data.name && (data.name.length < 2 || data.name.length > 200)) {
        errors.push('Invalid product name length');
    }
    
    return errors;
}

// ============ RATE LIMIT BYPASS PREVENTION ============
function isValidIPAddress(ip) {
    const ipv4Regex = /^(\d{1,3}\.){3}\d{1,3}$/;
    const ipv6Regex = /^([0-9a-fA-F]{0,4}:){2,7}[0-9a-fA-F]{0,4}$/;
    return ipv4Regex.test(ip) || ipv6Regex.test(ip);
}

// ============ VALIDATE ORDER DATA ============
function validateOrderData(data) {
    if (!data.items || !Array.isArray(data.items) || data.items.length === 0) {
        throw new Error('Invalid order items');
    }
    
    validateCartItems(data.items);
    
    if (data.shippingAddress) {
        if (!data.shippingAddress.street || !data.shippingAddress.city) {
            throw new Error('Invalid shipping address');
        }
    }
    
    return true;
}

module.exports = {
    validatePasswordStrength,
    sanitizeInput,
    isValidEmail,
    isValidPhone,
    isValidName,
    preventInjection,
    validateCartItems,
    validateProductUpdate,
    isValidIPAddress,
    validateOrderData
};

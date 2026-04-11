const mongoose = require("mongoose");

/**
 * Connect to MongoDB with a retry loop and graceful failure handling.
 */
const connectDB = async (opts = {}) => {
    const uri = process.env.MONGO_URI;
    if (!uri) {
        console.warn("MONGO_URI not set in environment; skipping DB connection.");
        return;
    }

    try {
        const hasSrv = uri.includes('mongodb+srv://');
        const missingDbName = /mongodb\+srv:\/\/[^\/]+\/(\?.*)?$/.test(uri) || /^mongodb:\/\/[^\/]+:\d+\/(\?.*)?$/.test(uri);
        
        if (missingDbName) {
            console.error('\nMONGO_URI is missing a database name!');
            console.error('Example: mongodb://localhost:27017/andhraRuchulu\n');
            return;
        }
        if (hasSrv) {
            console.log('MONGO_URI uses SRV. Ensure DNS lookups are allowed.');
        }
    } catch (e) {
        // Non-fatal validation error
    }

    const maxRetries = opts.maxRetries || 5;
    const retryDelay = opts.retryDelay || 5000; 
    let attempts = 0;

    while (attempts <= maxRetries) {
        try {
            await mongoose.connect(uri);
            console.log("MongoDB Connected Successfully ✅");
            return;
        } catch (error) {
            attempts++;
            console.error(`DB Connection Error (attempt ${attempts}):`, error.message);
            if (attempts > maxRetries) {
                console.error(`Failed to connect after ${attempts} attempts. Falling back to Memory DB.`);
                global.useMemoryDB = true;
                return;
            }
            console.log(`Retrying in ${retryDelay}ms...`);
            await new Promise(res => setTimeout(res, retryDelay));
        }
    }
};

module.exports = connectDB;
const mongoose = require("mongoose");

/**
 * Connect to MongoDB with a retry loop and graceful failure handling.
 * If MONGO_URI is not set, the function will log a warning and skip connecting.
 */
const connectDB = async (opts = {}) => {
    const uri = process.env.MONGO_URI;
    if (!uri) {
        console.warn("MONGO_URI not set in environment; skipping DB connection.");
        return;
    }

    // Quick validation: common mistake is placing the raw connection string
    // without specifying the database name (e.g. ending with "/?appName=...").
    // Also warn if using mongodb+srv and local DNS/SRV lookup may fail.
    try {
        const hasSrv = uri.includes('mongodb+srv://');
        const pathAfterHost = uri.replace(/^mongodb(\+srv)?:\/\//, '').split('/').slice(1).join('/');
        const missingDbName = /mongodb\+srv:\/\/[^\/]+\/(\?.*)?$/.test(uri) || /^mongodb:\/\/[^\/]+:\d+\/(\?.*)?$/.test(uri);
        if (missingDbName) {
            console.error('\nMONGO_URI appears to be missing a database name. Example valid formats:');
            console.error('  mongodb+srv://USER:PASS@cluster0.example.mongodb.net/myDatabase?retryWrites=true&w=majority');
            console.error('  mongodb://USER:PASS@localhost:27017/myDatabase');
            console.error('Please update your .env MONGO_URI and restart the server.\n');
            return;
        }
        if (hasSrv) {
            console.log('MONGO_URI uses mongodb+srv (SRV). Ensure DNS/SRV lookups are allowed from this environment.');
        }
    } catch (e) {
        // non-fatal — continue to attempt connection and let mongoose error handling show details
    }

    const maxRetries = opts.maxRetries || 5;
    const retryDelay = opts.retryDelay || 5000; // ms
    let attempts = 0;

    while (attempts <= maxRetries) {
        try {
            // Mongoose v6+ parses connection options automatically; pass URI only
            await mongoose.connect(uri);
            console.log("MongoDB Connected");
            return;
        } catch (error) {
            attempts++;
            console.error(`DB Connection Error (attempt ${attempts}):`, error.message || error);
            if (attempts > maxRetries) {
                console.error(`Failed to connect to MongoDB after ${attempts} attempts.`);
                // mark that we should fall back to in-memory storage
                global.useMemoryDB = true;
                // Do not exit process: allow server to start for development without DB.
                return;
            }
            console.log(`Retrying in ${retryDelay}ms...`);
            await new Promise(res => setTimeout(res, retryDelay));
        }
    }
};

module.exports = connectDB;

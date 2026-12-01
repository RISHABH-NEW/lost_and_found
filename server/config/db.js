const mongoose = require('mongoose');

let mongoMemoryServer = null;

const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/campus_lost_found';
  
  try {
    // Attempt connecting to the configured MongoDB with a short timeout
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 2500,
    });
    console.log(`[Database] Connected to external MongoDB at ${uri}`);
  } catch (err) {
    console.warn(`[Database] Could not connect to external MongoDB: ${err.message}`);
    console.log('[Database] Starting built-in MongoDB server for local operation...');
    
    try {
      const { MongoMemoryServer } = require('mongodb-memory-server');
      mongoMemoryServer = await MongoMemoryServer.create();
      const memoryUri = mongoMemoryServer.getUri();
      await mongoose.connect(memoryUri);
      console.log(`[Database] Connected to built-in MongoDB at ${memoryUri}`);
    } catch (innerErr) {
      console.error('[Database] Failed to initialize built-in MongoDB:', innerErr);
      throw innerErr;
    }
  }
};

const disconnectDB = async () => {
  await mongoose.disconnect();
  if (mongoMemoryServer) {
    await mongoMemoryServer.stop();
  }
};

module.exports = { connectDB, disconnectDB };

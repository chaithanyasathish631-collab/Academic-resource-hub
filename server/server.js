const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dns = require('node:dns');
require('dotenv').config();

// Fix for Node.js DNS issues
dns.setServers(['8.8.8.8', '1.1.1.1']); 

const app = express();

// Middleware - MUST come before routes
app.use(cors());
app.use(express.json());

// Routes - Linking the prefix to the file
app.use('/api/notes', require('./routes/noteRoutes'));

// Database Connection
const connectDB = async () => {
  try {
    console.log("⏳ Connecting to MongoDB...");
    const dbURI = process.env.MONGO_URI || 'mongodb+srv://chaithu:iseHub123@cluster0.b6et17t.mongodb.net/ise_hub?retryWrites=true&w=majority';

    const conn = await mongoose.connect(dbURI, {
      serverSelectionTimeoutMS: 5000, 
      family: 4 
    });

    console.log(`✅ Connected to MongoDB: ${conn.connection.host}`);
  } catch (err) {
    console.error('❌ Connection error:', err.message);
  }
};

connectDB();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
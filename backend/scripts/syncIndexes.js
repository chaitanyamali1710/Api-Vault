const mongoose = require('mongoose');
require('dotenv').config();
const API = require('../models/API');

(async () => {
  try {
    const uri = process.env.MONGO_URI;
    if (!uri) throw new Error('MONGO_URI not set in backend/.env');
    await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('Connected to MongoDB, syncing indexes for API collection...');
    await API.syncIndexes();
    console.log('✅ Indexes synced for APIs collection');
    process.exit(0);
  } catch (err) {
    console.error('Error syncing indexes:', err);
    process.exit(1);
  }
})();

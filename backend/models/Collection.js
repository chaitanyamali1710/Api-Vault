const mongoose = require('mongoose');

const collectionSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Collection name is required'], trim: true },
  description: { type: String, default: '' },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  apis: [{ type: mongoose.Schema.Types.ObjectId, ref: 'API' }],
  createdAt: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Collection', collectionSchema);

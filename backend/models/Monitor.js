const mongoose = require('mongoose');

const monitorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  api: { type: mongoose.Schema.Types.ObjectId, ref: 'API', required: true },
  endpoint: { type: String, default: '' },
  intervalMinutes: { type: Number, default: 5 },
  webhookUrl: { type: String },
  enabled: { type: Boolean, default: true },
  lastStatus: { type: String, enum: ['healthy','degraded','down','unknown'], default: 'unknown' },
  lastChecked: Date
}, { timestamps: true });

module.exports = mongoose.model('Monitor', monitorSchema);

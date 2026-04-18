const mongoose = require('mongoose');

const apiSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'API name is required'], trim: true, unique: true },
  description: { type: String, required: [true, 'API description is required'], maxlength: [500, 'Description cannot exceed 500 characters'] },
  category: { type: String, required: true },
  baseURL: { type: String, required: [true, 'Base URL is required'] },
  authType: { type: String, enum: ['none', 'apiKey', 'oauth', 'bearer'], default: 'none' },
  authDetails: { headerName: String, paramName: String, authInstructions: String },
  endpoints: [{
    method: { type: String, enum: ['GET','POST','PUT','DELETE','PATCH'], required: true },
    path: { type: String, required: true },
    description: String,
    // Use Mixed to avoid strict casting issues for diverse parameter shapes
    parameters: [mongoose.Schema.Types.Mixed],
    exampleResponse: mongoose.Schema.Types.Mixed
  }],
  rateLimits: {
    free: { requests: Number, period: String, resetTime: String },
    paid: { tier: String, requests: Number, cost: String }
  },
  isActive: { type: Boolean, default: true },
  lastChecked: { type: Date, default: Date.now },
  healthStatus: { type: String, enum: ['healthy','degraded','down'], default: 'healthy' },
  responseTime: { type: Number, default: 0 },
  officialDocs: String,
  usageCount: { type: Number, default: 0 },
  savedByUsers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  rating: { average: { type: Number, default: 0 }, count: { type: Number, default: 0 } },
  tags: [String],
  addedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now }
}, { timestamps: true });

apiSchema.index({ name: 'text', description: 'text', tags: 'text' });
apiSchema.index({ category: 1 });
apiSchema.index({ isActive: 1, healthStatus: 1 });

module.exports = mongoose.model('API', apiSchema);

const mongoose = require('mongoose');

const historySchema = new mongoose.Schema({
  detected: { type: String, required: true },
  confidence: { type: Number },
  sessionId: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('History', historySchema);

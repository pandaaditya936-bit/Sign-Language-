const mongoose = require('mongoose');

const signSchema = new mongoose.Schema({
  letter: { type: String, required: true, unique: true },
  word: { type: String },
  description: { type: String },
  category: { type: String, default: 'alphabet' },
}, { timestamps: true });

module.exports = mongoose.model('Sign', signSchema);

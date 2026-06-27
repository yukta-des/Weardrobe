const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true
  },
  name: {
    type: String,
    trim: true
  },
  styleProfile: {
    undertone: { type: String, default: '' },       // warm, cool, neutral
    season: { type: String, default: '' },          // Spring, Summer, Autumn, Winter
    aesthetic: { type: String, default: '' },       // Minimalist, Bohemian, Streetwear, etc.
    contrast: { type: String, default: '' },        // high, low, medium
    colorsToWear: [String],
    colorsToAvoid: [String],
    completedAt: { type: Date }
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('User', UserSchema);

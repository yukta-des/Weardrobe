const mongoose = require('mongoose');

const OutfitSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  items: [
    {
      category: { type: String, required: true }, // top, bottom, shoes, jacket, accessory
      color: { type: String, required: true },    // hex code
      colorName: { type: String },                // user friendly color name
      name: { type: String }                      // item description name
    }
  ],
  harmonyScore: {
    type: Number,
    required: true
  },
  harmonyFeedback: {
    type: String,
    default: ''
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Outfit', OutfitSchema);

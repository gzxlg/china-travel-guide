const mongoose = require('mongoose');

const guideSchema = new mongoose.Schema({
  title: {
    en: { type: String, required: true },
    zh: { type: String, required: true },
    ja: { type: String },
    ko: { type: String },
    fr: { type: String },
    de: { type: String }
  },
  content: {
    en: { type: String, required: true },
    zh: { type: String, required: true },
    ja: { type: String },
    ko: { type: String },
    fr: { type: String },
    de: { type: String }
  },
  category: {
    type: String,
    required: true,
    enum: ['language', 'culture', 'food', 'etiquette', 'daily-life', 'emergency']
  },
  icon: {
    type: String,
    default: 'info'
  },
  tips: {
    en: [String],
    zh: [String],
    ja: [String],
    ko: [String],
    fr: [String],
    de: [String]
  },
  order: {
    type: Number,
    default: 0
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt field before saving
guideSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Guide', guideSchema);

const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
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
  type: {
    type: String,
    required: true,
    enum: ['wechat', 'alipay', 'bank', 'cash', 'card', 'other']
  },
  icon: {
    type: String,
    default: 'payment'
  },
  steps: {
    en: [String],
    zh: [String],
    ja: [String],
    ko: [String],
    fr: [String],
    de: [String]
  },
  tips: {
    en: [String],
    zh: [String],
    ja: [String],
    ko: [String],
    fr: [String],
    de: [String]
  },
  warnings: {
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
paymentSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Payment', paymentSchema);

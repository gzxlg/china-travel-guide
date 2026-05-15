const mongoose = require('mongoose');

const transportSchema = new mongoose.Schema({
  title: {
    en: { type: String, required: true },
    zh: { type: String, required: true },
    ja: { type: String },
    ko: { type: String },
    fr: { type: String },
    de: { type: String }
  },
  description: {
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
    enum: ['subway', 'bus', 'taxi', 'train', 'plane', 'bike', 'walking', 'other']
  },
  city: {
    type: String,
    required: true,
    enum: ['beijing', 'shanghai', 'guangzhou', 'shenzhen', 'chengdu', 'hangzhou', 'xian', 'nanjing', 'wuhan', 'all']
  },
  icon: {
    type: String,
    default: 'directions'
  },
  content: {
    en: { type: String, required: true },
    zh: { type: String, required: true },
    ja: { type: String },
    ko: { type: String },
    fr: { type: String },
    de: { type: String }
  },
  tips: {
    en: [String],
    zh: [String],
    ja: [String],
    ko: [String],
    fr: [String],
    de: [String]
  },
  routes: {
    en: [String],
    zh: [String],
    ja: [String],
    ko: [String],
    fr: [String],
    de: [String]
  },
  price: {
    min: Number,
    max: Number,
    currency: {
      type: String,
      default: 'CNY'
    }
  },
  operatingHours: {
    weekdays: String,
    weekends: String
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
transportSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Transport', transportSchema);

const mongoose = require('mongoose');

const travelSchema = new mongoose.Schema({
  name: {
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
  city: {
    type: String,
    required: true,
    enum: ['beijing', 'shanghai', 'guangzhou', 'shenzhen', 'chengdu', 'hangzhou', 'xian', 'nanjing', 'wuhan', 'other']
  },
  category: {
    type: String,
    required: true,
    enum: ['attraction', 'museum', 'park', 'temple', 'shopping', 'entertainment', 'nature']
  },
  images: [{
    url: String,
    caption: String
  }],
  rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 0
  },
  reviewCount: {
    type: Number,
    default: 0
  },
  price: {
    type: Number,
    default: 0
  },
  priceCurrency: {
    type: String,
    default: 'CNY'
  },
  address: {
    en: String,
    zh: String,
    ja: String,
    ko: String,
    fr: String,
    de: String
  },
  openingHours: {
    weekdays: String,
    weekends: String,
    holidays: String
  },
  contact: {
    phone: String,
    website: String,
    email: String
  },
  tips: {
    en: [String],
    zh: [String],
    ja: [String],
    ko: [String],
    fr: [String],
    de: [String]
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      index: '2dsphere'
    }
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

// Create text index for search
travelSchema.index({
  'name.en': 'text',
  'name.zh': 'text',
  'description.en': 'text',
  'description.zh': 'text'
});

// Update the updatedAt field before saving
travelSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Travel', travelSchema);

const mongoose = require('mongoose');

const templeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Temple name is required'],
    trim: true
  },
  location: {
    type: String,
    required: [true, 'Location is required'],
    trim: true
  },
  state: {
    type: String,
    required: [true, 'State is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Description is required']
  },
  deity: {
    type: String,
    required: [true, 'Deity name is required'],
    trim: true
  },
  image: {
    type: String,
    default: ''
  },
  timings: {
    opening: { type: String, default: '06:00 AM' },
    closing: { type: String, default: '09:00 PM' }
  },
  specialFeatures: [String],
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Temple', templeSchema);

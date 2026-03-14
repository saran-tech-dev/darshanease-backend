const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User reference is required']
  },
  temple: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Temple',
    required: [true, 'Temple reference is required']
  },
  amount: {
    type: Number,
    required: [true, 'Donation amount is required'],
    min: 1
  },
  purpose: {
    type: String,
    enum: ['General', 'Temple Maintenance', 'Annadanam', 'Festival', 'Education', 'Other'],
    default: 'General'
  },
  message: {
    type: String,
    trim: true,
    maxlength: 500
  },
  isAnonymous: {
    type: Boolean,
    default: false
  },
  donatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Donation', donationSchema);

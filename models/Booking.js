const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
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
  slot: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'DarshanSlot',
    required: [true, 'Slot reference is required']
  },
  numberOfTickets: {
    type: Number,
    required: [true, 'Number of tickets is required'],
    min: 1,
    max: 10
  },
  totalAmount: {
    type: Number,
    required: true
  },
  bookingReference: {
    type: String,
    unique: true
  },
  status: {
    type: String,
    enum: ['Confirmed', 'Cancelled', 'Completed'],
    default: 'Confirmed'
  },
  visitorNames: [String],
  bookedAt: {
    type: Date,
    default: Date.now
  }
});

// Generate booking reference before saving
bookingSchema.pre('save', function(next) {
  if (!this.bookingReference) {
    this.bookingReference = 'DE-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).substring(2, 6).toUpperCase();
  }
  next();
});

module.exports = mongoose.model('Booking', bookingSchema);

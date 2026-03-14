const mongoose = require('mongoose');

const darshanSlotSchema = new mongoose.Schema({
  temple: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Temple',
    required: [true, 'Temple reference is required']
  },
  date: {
    type: Date,
    required: [true, 'Date is required']
  },
  timeSlot: {
    type: String,
    required: [true, 'Time slot is required'],
    trim: true
  },
  slotType: {
    type: String,
    enum: ['General', 'VIP', 'Special Pooja', 'Abhishekam'],
    default: 'General'
  },
  capacity: {
    type: Number,
    required: [true, 'Capacity is required'],
    min: 1
  },
  bookedCount: {
    type: Number,
    default: 0,
    min: 0
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: 0
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Virtual for available count
darshanSlotSchema.virtual('availableCount').get(function() {
  return this.capacity - this.bookedCount;
});

darshanSlotSchema.set('toJSON', { virtuals: true });
darshanSlotSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('DarshanSlot', darshanSlotSchema);

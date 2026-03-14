const Booking = require('../models/Booking');
const DarshanSlot = require('../models/DarshanSlot');

// @desc    Create a new booking
// @route   POST /api/bookings
exports.createBooking = async (req, res) => {
  try {
    const { temple, slot, numberOfTickets, visitorNames } = req.body;

    // Find the slot and check availability
    const darshanSlot = await DarshanSlot.findById(slot);
    if (!darshanSlot) {
      return res.status(404).json({ success: false, message: 'Slot not found' });
    }

    if (!darshanSlot.isActive) {
      return res.status(400).json({ success: false, message: 'This slot is no longer available' });
    }

    const availableCount = darshanSlot.capacity - darshanSlot.bookedCount;
    if (numberOfTickets > availableCount) {
      return res.status(400).json({
        success: false,
        message: `Only ${availableCount} tickets available for this slot`
      });
    }

    // Calculate total amount
    const totalAmount = darshanSlot.price * numberOfTickets;

    // Create booking
    const booking = await Booking.create({
      user: req.user._id,
      temple,
      slot,
      numberOfTickets,
      totalAmount,
      visitorNames: visitorNames || []
    });

    // Update booked count in slot
    darshanSlot.bookedCount += numberOfTickets;
    await darshanSlot.save();

    // Populate booking details
    await booking.populate([
      { path: 'temple', select: 'name location' },
      { path: 'slot', select: 'date timeSlot slotType price' }
    ]);

    res.status(201).json({
      success: true,
      message: 'Booking confirmed successfully!',
      booking
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get current user's bookings
// @route   GET /api/bookings/my
exports.getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate('temple', 'name location image')
      .populate('slot', 'date timeSlot slotType price')
      .sort({ bookedAt: -1 });

    res.status(200).json({ success: true, count: bookings.length, bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Cancel a booking
// @route   PUT /api/bookings/:id/cancel
exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    if (booking.user.toString() !== req.user._id.toString() && req.user.role !== 'ADMIN') {
      return res.status(403).json({ success: false, message: 'Not authorized to cancel this booking' });
    }

    if (booking.status === 'Cancelled') {
      return res.status(400).json({ success: false, message: 'Booking is already cancelled' });
    }

    // Update booking status
    booking.status = 'Cancelled';
    await booking.save();

    // Release the slots
    const darshanSlot = await DarshanSlot.findById(booking.slot);
    if (darshanSlot) {
      darshanSlot.bookedCount = Math.max(0, darshanSlot.bookedCount - booking.numberOfTickets);
      await darshanSlot.save();
    }

    res.status(200).json({ success: true, message: 'Booking cancelled successfully', booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single booking
// @route   GET /api/bookings/:id
exports.getBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('temple', 'name location image')
      .populate('slot', 'date timeSlot slotType price')
      .populate('user', 'name email phone');

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    if (booking.user._id.toString() !== req.user._id.toString() && req.user.role !== 'ADMIN') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    res.status(200).json({ success: true, booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all bookings (Admin)
// @route   GET /api/bookings
exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('temple', 'name location')
      .populate('slot', 'date timeSlot slotType price')
      .populate('user', 'name email')
      .sort({ bookedAt: -1 });

    res.status(200).json({ success: true, count: bookings.length, bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

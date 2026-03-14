const express = require('express');
const router = express.Router();
const { createBooking, getMyBookings, cancelBooking, getBooking, getAllBookings } = require('../controllers/bookingController');
const { protect, authorize } = require('../middleware/auth');

router.post('/', protect, createBooking);
router.get('/my', protect, getMyBookings);
router.get('/:id', protect, getBooking);
router.put('/:id/cancel', protect, cancelBooking);
router.get('/', protect, authorize('ADMIN'), getAllBookings);

module.exports = router;

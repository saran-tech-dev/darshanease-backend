const express = require('express');
const router = express.Router();
const { getSlotsByTemple, getSlot, createSlot, updateSlot, deleteSlot, getAllSlots } = require('../controllers/slotController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', protect, authorize('ADMIN'), getAllSlots);
router.get('/temple/:templeId', getSlotsByTemple);
router.get('/:id', getSlot);
router.post('/', protect, authorize('ADMIN'), createSlot);
router.put('/:id', protect, authorize('ADMIN'), updateSlot);
router.delete('/:id', protect, authorize('ADMIN'), deleteSlot);

module.exports = router;

const DarshanSlot = require('../models/DarshanSlot');

// @desc    Get slots for a temple
// @route   GET /api/slots/temple/:templeId
exports.getSlotsByTemple = async (req, res) => {
  try {
    const { date, slotType } = req.query;
    let query = { temple: req.params.templeId, isActive: true };

    if (date) {
      const startDate = new Date(date);
      startDate.setHours(0, 0, 0, 0);
      const endDate = new Date(date);
      endDate.setHours(23, 59, 59, 999);
      query.date = { $gte: startDate, $lte: endDate };
    }
    if (slotType) {
      query.slotType = slotType;
    }

    const slots = await DarshanSlot.find(query)
      .populate('temple', 'name location')
      .sort({ date: 1, timeSlot: 1 });

    res.status(200).json({ success: true, count: slots.length, slots });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single slot
// @route   GET /api/slots/:id
exports.getSlot = async (req, res) => {
  try {
    const slot = await DarshanSlot.findById(req.params.id).populate('temple', 'name location');
    if (!slot) {
      return res.status(404).json({ success: false, message: 'Slot not found' });
    }
    res.status(200).json({ success: true, slot });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create slot (Admin)
// @route   POST /api/slots
exports.createSlot = async (req, res) => {
  try {
    const slot = await DarshanSlot.create(req.body);
    res.status(201).json({ success: true, message: 'Slot created successfully', slot });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update slot (Admin)
// @route   PUT /api/slots/:id
exports.updateSlot = async (req, res) => {
  try {
    const slot = await DarshanSlot.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!slot) {
      return res.status(404).json({ success: false, message: 'Slot not found' });
    }
    res.status(200).json({ success: true, message: 'Slot updated successfully', slot });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete slot (Admin)
// @route   DELETE /api/slots/:id
exports.deleteSlot = async (req, res) => {
  try {
    const slot = await DarshanSlot.findByIdAndDelete(req.params.id);
    if (!slot) {
      return res.status(404).json({ success: false, message: 'Slot not found' });
    }
    res.status(200).json({ success: true, message: 'Slot deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all slots (Admin)
// @route   GET /api/slots
exports.getAllSlots = async (req, res) => {
  try {
    const slots = await DarshanSlot.find()
      .populate('temple', 'name location')
      .sort({ date: 1 });
    res.status(200).json({ success: true, count: slots.length, slots });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

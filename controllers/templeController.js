const Temple = require('../models/Temple');

// @desc    Get all temples
// @route   GET /api/temples
exports.getTemples = async (req, res) => {
  try {
    const { search, state } = req.query;
    let query = { isActive: true };

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } },
        { deity: { $regex: search, $options: 'i' } }
      ];
    }
    if (state) {
      query.state = { $regex: state, $options: 'i' };
    }

    const temples = await Temple.find(query).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: temples.length, temples });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single temple
// @route   GET /api/temples/:id
exports.getTemple = async (req, res) => {
  try {
    const temple = await Temple.findById(req.params.id);
    if (!temple) {
      return res.status(404).json({ success: false, message: 'Temple not found' });
    }
    res.status(200).json({ success: true, temple });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create temple (Admin)
// @route   POST /api/temples
exports.createTemple = async (req, res) => {
  try {
    const temple = await Temple.create(req.body);
    res.status(201).json({ success: true, message: 'Temple created successfully', temple });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update temple (Admin)
// @route   PUT /api/temples/:id
exports.updateTemple = async (req, res) => {
  try {
    const temple = await Temple.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!temple) {
      return res.status(404).json({ success: false, message: 'Temple not found' });
    }
    res.status(200).json({ success: true, message: 'Temple updated successfully', temple });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete temple (Admin)
// @route   DELETE /api/temples/:id
exports.deleteTemple = async (req, res) => {
  try {
    const temple = await Temple.findByIdAndDelete(req.params.id);
    if (!temple) {
      return res.status(404).json({ success: false, message: 'Temple not found' });
    }
    res.status(200).json({ success: true, message: 'Temple deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

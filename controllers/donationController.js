const Donation = require('../models/Donation');

// @desc    Make a donation
// @route   POST /api/donations
exports.createDonation = async (req, res) => {
  try {
    const { temple, amount, purpose, message, isAnonymous } = req.body;

    const donation = await Donation.create({
      user: req.user._id,
      temple,
      amount,
      purpose: purpose || 'General',
      message,
      isAnonymous: isAnonymous || false
    });

    await donation.populate('temple', 'name location');

    res.status(201).json({
      success: true,
      message: 'Thank you for your generous donation!',
      donation
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get current user's donations
// @route   GET /api/donations/my
exports.getMyDonations = async (req, res) => {
  try {
    const donations = await Donation.find({ user: req.user._id })
      .populate('temple', 'name location')
      .sort({ donatedAt: -1 });

    res.status(200).json({ success: true, count: donations.length, donations });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all donations (Admin)
// @route   GET /api/donations
exports.getAllDonations = async (req, res) => {
  try {
    const donations = await Donation.find()
      .populate('temple', 'name location')
      .populate('user', 'name email')
      .sort({ donatedAt: -1 });

    const totalAmount = donations.reduce((sum, d) => sum + d.amount, 0);

    res.status(200).json({
      success: true,
      count: donations.length,
      totalAmount,
      donations
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const Contact = require('../models/Contact');
const asyncHandler = require('../utils/asyncHandler');

// @desc    Submit a contact message
// @route   POST /api/contact
// @access  Public
exports.submitContact = asyncHandler(async (req, res) => {
  const { name, email, message } = req.body;
  await Contact.create({ name, email, message });
  res.status(201).json({
    success: true,
    message: "Thanks! We'll get back to you shortly.",
  });
});

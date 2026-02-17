const Scan = require('../models/Scan');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');

// @desc    Save a new product scan
// @route   POST /api/scans
// @access  Private
exports.saveScan = asyncHandler(async (req, res) => {
  const {
    barcode, name, brand, category,
    nutritionGrade, ingredientsSummary,
    harmfulCount, beneficialCount,
  } = req.body;

  const scan = await Scan.create({
    user: req.user._id,
    barcode,
    name,
    brand,
    category,
    nutritionGrade,
    ingredientsSummary,
    harmfulCount: harmfulCount || 0,
    beneficialCount: beneficialCount || 0,
  });

  res.status(201).json({ success: true, scan });
});

// @desc    Get all scans for current user (with pagination)
// @route   GET /api/scans
// @access  Private
exports.getScans = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;

  const filter = { user: req.user._id };

  // Optional category filter
  if (req.query.category) {
    filter.category = req.query.category;
  }

  const [scans, total] = await Promise.all([
    Scan.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Scan.countDocuments(filter),
  ]);

  res.status(200).json({
    success: true,
    total,
    page,
    pages: Math.ceil(total / limit),
    scans,
  });
});

// @desc    Delete a scan
// @route   DELETE /api/scans/:id
// @access  Private
exports.deleteScan = asyncHandler(async (req, res, next) => {
  const scan = await Scan.findOne({ _id: req.params.id, user: req.user._id });
  if (!scan) {
    return next(new AppError('Scan not found', 404));
  }
  await scan.deleteOne();
  res.status(200).json({ success: true, message: 'Scan deleted' });
});

// @desc    Get scan statistics for the current user
// @route   GET /api/scans/stats
// @access  Private
exports.getScanStats = asyncHandler(async (req, res) => {
  const stats = await Scan.aggregate([
    { $match: { user: req.user._id } },
    {
      $group: {
        _id: '$category',
        count: { $sum: 1 },
        avgHarmful: { $avg: '$harmfulCount' },
        avgBeneficial: { $avg: '$beneficialCount' },
      },
    },
    { $sort: { count: -1 } },
  ]);

  const total = await Scan.countDocuments({ user: req.user._id });

  res.status(200).json({ success: true, total, stats });
});

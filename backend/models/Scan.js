const mongoose = require('mongoose');

const scanSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    barcode: {
      type: String,
      required: [true, 'Barcode is required'],
      trim: true,
    },
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
    },
    brand: {
      type: String,
      trim: true,
      default: 'Unknown',
    },
    category: {
      type: String,
      enum: ['food', 'supplement', 'cosmetic', 'company', 'unknown'],
      default: 'unknown',
    },
    nutritionGrade: {
      type: String,
      trim: true,
    },
    ingredientsSummary: {
      type: String,
    },
    harmfulCount: {
      type: Number,
      default: 0,
    },
    beneficialCount: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

// Index for fast user-based queries sorted by date
scanSchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model('Scan', scanSchema);

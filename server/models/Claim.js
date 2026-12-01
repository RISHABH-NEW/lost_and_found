const mongoose = require('mongoose');

const claimSchema = new mongoose.Schema(
  {
    item: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Item',
      required: true,
      index: true,
    },
    claimant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    poster: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    inquiryType: {
      type: String,
      enum: ['Claim', 'Inquiry', 'FoundMatch'],
      default: 'Claim',
    },
    message: {
      type: String,
      required: [true, 'Message is required'],
      trim: true,
      maxlength: [1500, 'Message cannot exceed 1500 characters'],
    },
    identifyingDetails: {
      type: String,
      trim: true,
      default: '',
      maxlength: [1000, 'Proof details cannot exceed 1000 characters'],
    },
    contactPreference: {
      type: String,
      trim: true,
      default: '',
    },
    status: {
      type: String,
      enum: ['Pending', 'Approved', 'Declined', 'Resolved'],
      default: 'Pending',
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

claimSchema.index({ poster: 1, createdAt: -1 });
claimSchema.index({ claimant: 1, createdAt: -1 });

module.exports = mongoose.model('Claim', claimSchema);

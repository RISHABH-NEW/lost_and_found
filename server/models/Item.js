const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema(
  {
    itemCode: {
      type: String,
      unique: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, 'Item title is required'],
      trim: true,
      maxlength: [120, 'Title cannot exceed 120 characters'],
    },
    type: {
      type: String,
      enum: {
        values: ['Lost', 'Found'],
        message: '{VALUE} is not a valid item type',
      },
      required: [true, 'Item type (Lost or Found) is required'],
      index: true,
    },
    category: {
      type: String,
      enum: [
        'keys',
        'electronics',
        'cards',
        'books',
        'wallets',
        'apparel',
        'other',
      ],
      required: [true, 'Category is required'],
      index: true,
    },
    location: {
      type: String,
      required: [true, 'Campus location is required'],
      trim: true,
      index: true,
    },
    locationDetail: {
      type: String,
      trim: true,
      default: '',
    },
    date: {
      type: Date,
      required: [true, 'Date is required'],
      index: true,
    },
    timeFrame: {
      type: String,
      enum: ['Morning', 'Afternoon', 'Evening', 'Night', 'Unknown'],
      default: 'Unknown',
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      maxlength: [2000, 'Description cannot exceed 2000 characters'],
    },
    rewardNotes: {
      type: String,
      trim: true,
      default: '',
    },
    custodyPoint: {
      type: String,
      trim: true,
      default: '',
    },
    imagePath: {
      type: String,
      default: '',
    },
    additionalImages: {
      type: [String],
      default: [],
    },
    status: {
      type: String,
      enum: ['Active', 'Resolved'],
      default: 'Active',
      index: true,
    },
    resolvedAt: {
      type: Date,
      default: null,
    },
    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// Auto-generate human-readable item code if not present (e.g., CLF-8492)
itemSchema.pre('validate', function (next) {
  if (!this.itemCode) {
    const prefix = this.type === 'Lost' ? 'LF' : 'FD';
    const rand = Math.floor(1000 + Math.random() * 9000);
    this.itemCode = `${prefix}-${rand}`;
  }
  next();
});

// Compound indexes for filter combinations & sorting
itemSchema.index({ type: 1, status: 1, date: -1 });
itemSchema.index({ category: 1, status: 1 });
itemSchema.index({ location: 1, status: 1 });

// Full text search index on title and description
itemSchema.index(
  {
    title: 'text',
    description: 'text',
    locationDetail: 'text',
  },
  {
    weights: {
      title: 10,
      description: 5,
      locationDetail: 3,
    },
    name: 'ItemTextSearchIndex',
  }
);

module.exports = mongoose.model('Item', itemSchema);

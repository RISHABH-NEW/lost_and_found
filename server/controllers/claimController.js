const Claim = require('../models/Claim');
const Item = require('../models/Item');

// POST /api/claims - Initiate private contact or claim
const createClaim = async (req, res, next) => {
  try {
    const { itemId, message, identifyingDetails, inquiryType, contactPreference } =
      req.body;

    if (!itemId || !message) {
      return res.status(400).json({
        success: false,
        message: 'Item ID and message are required.',
      });
    }

    const item = await Item.findById(itemId);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Listing not found.',
      });
    }

    // Do not allow claiming own item
    if (item.postedBy.toString() === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: 'You cannot initiate a claim on your own listing.',
      });
    }

    const claim = new Claim({
      item: item._id,
      poster: item.postedBy,
      claimant: req.user._id,
      inquiryType: inquiryType || 'Claim',
      message: message.trim(),
      identifyingDetails: identifyingDetails ? identifyingDetails.trim() : '',
      contactPreference: contactPreference ? contactPreference.trim() : '',
      status: 'Pending',
    });

    await claim.save();

    await claim.populate('claimant', 'name role department');
    await claim.populate('item', 'title itemCode type location');

    return res.status(201).json({
      success: true,
      message: 'Your message has been privately relayed to the poster.',
      claim,
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/claims/received - Get claims/inquiries sent to current user's listings
const getReceivedClaims = async (req, res, next) => {
  try {
    const userId = req.user._id;

    const claims = await Claim.find({ poster: userId })
      .populate('item', 'title itemCode type status location')
      .populate('claimant', 'name role department')
      .sort('-createdAt');

    return res.json({
      success: true,
      claims,
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/claims/item/:itemId - Get claims for a specific item (poster only)
const getItemClaims = async (req, res, next) => {
  try {
    const { itemId } = req.params;
    const item = await Item.findById(itemId);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found.',
      });
    }

    if (item.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Forbidden: You can only view claims on your own listings.',
      });
    }

    const claims = await Claim.find({ item: itemId })
      .populate('claimant', 'name role department')
      .sort('-createdAt');

    return res.json({
      success: true,
      claims,
    });
  } catch (err) {
    next(err);
  }
};

// PATCH /api/claims/:id/status - Update claim status (poster only)
const updateClaimStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['Pending', 'Approved', 'Declined', 'Resolved'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status value.',
      });
    }

    const claim = await Claim.findById(id).populate('item');
    if (!claim) {
      return res.status(404).json({
        success: false,
        message: 'Claim not found.',
      });
    }

    // Only the poster can update claim status
    if (claim.poster.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Forbidden: Only the listing poster can update claim status.',
      });
    }

    claim.status = status;
    await claim.save();

    // If claim is approved or resolved, optionally prompt or update item status
    if (status === 'Approved') {
      // Mark item as resolved automatically if user chooses
      if (req.body.resolveItem) {
        await Item.findByIdAndUpdate(claim.item._id, {
          status: 'Resolved',
          resolvedAt: new Date(),
        });
      }
    }

    return res.json({
      success: true,
      message: `Claim status updated to ${status}.`,
      claim,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createClaim,
  getReceivedClaims,
  getItemClaims,
  updateClaimStatus,
};

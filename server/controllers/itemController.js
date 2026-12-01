const Item = require('../models/Item');
const Claim = require('../models/Claim');

// Helper to sanitize poster info for public responses
const sanitizeItem = (item) => {
  const itemObj = item.toObject ? item.toObject() : item;
  if (itemObj.postedBy && typeof itemObj.postedBy === 'object') {
    itemObj.postedBy = {
      _id: itemObj.postedBy._id,
      name: itemObj.postedBy.name,
      role: itemObj.postedBy.role,
      department: itemObj.postedBy.department,
      createdAt: itemObj.postedBy.createdAt,
    };
  }
  return itemObj;
};

// GET /api/items - Browse & Search Catalog
const getItems = async (req, res, next) => {
  try {
    const {
      q,
      type,
      category,
      location,
      status = 'Active',
      startDate,
      endDate,
      page = 1,
      limit = 20,
      sort = '-createdAt',
    } = req.query;

    const query = {};

    // Status filter: defaults to 'Active', or 'Resolved', or 'all'
    if (status && status !== 'all') {
      query.status = status;
    }

    // Type filter: 'Lost' or 'Found'
    if (type && type !== 'all') {
      query.type = type;
    }

    // Category filter
    if (category && category !== 'all') {
      query.category = category.toLowerCase();
    }

    // Location / campus zone filter
    if (location && location !== 'all') {
      // Allow comma-separated or single location
      const locations = location.split(',').map((l) => l.trim());
      if (locations.length === 1) {
        query.location = { $regex: new RegExp(locations[0], 'i') };
      } else {
        query.location = { $in: locations.map((l) => new RegExp(l, 'i')) };
      }
    }

    // Date range filter
    if (startDate || endDate) {
      query.date = {};
      if (startDate) {
        query.date.$gte = new Date(startDate);
      }
      if (endDate) {
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        query.date.$lte = end;
      }
    }

    // Search query: Text search or regex fallback
    if (q && q.trim()) {
      const searchTerm = q.trim();
      query.$or = [
        { title: { $regex: searchTerm, $options: 'i' } },
        { description: { $regex: searchTerm, $options: 'i' } },
        { locationDetail: { $regex: searchTerm, $options: 'i' } },
        { location: { $regex: searchTerm, $options: 'i' } },
        { itemCode: { $regex: searchTerm, $options: 'i' } },
      ];
    }

    const pageNum = Math.max(1, parseInt(page, 10));
    const limitNum = Math.min(50, Math.max(1, parseInt(limit, 10)));
    const skip = (pageNum - 1) * limitNum;

    const [items, total] = await Promise.all([
      Item.find(query)
        .populate('postedBy', 'name role department createdAt')
        .sort(sort)
        .skip(skip)
        .limit(limitNum),
      Item.countDocuments(query),
    ]);

    // Count stats for filter pills
    const [totalActive, totalLost, totalFound, totalResolved] = await Promise.all([
      Item.countDocuments({ status: 'Active' }),
      Item.countDocuments({ status: 'Active', type: 'Lost' }),
      Item.countDocuments({ status: 'Active', type: 'Found' }),
      Item.countDocuments({ status: 'Resolved' }),
    ]);

    return res.json({
      success: true,
      items: items.map(sanitizeItem),
      total,
      page: pageNum,
      totalPages: Math.ceil(total / limitNum) || 1,
      stats: {
        active: totalActive,
        lost: totalLost,
        found: totalFound,
        resolved: totalResolved,
      },
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/items/:id - Retrieve Item Details
const getItemById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const item = await Item.findById(id).populate(
      'postedBy',
      'name role department createdAt'
    );

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item listing not found.',
      });
    }

    const sanitized = sanitizeItem(item);

    // If caller is authenticated, indicate whether they are the owner
    const isOwner =
      req.user &&
      item.postedBy &&
      item.postedBy._id.toString() === req.user._id.toString();

    return res.json({
      success: true,
      item: sanitized,
      isOwner: Boolean(isOwner),
    });
  } catch (err) {
    next(err);
  }
};

// POST /api/items - Create Item Listing
const createItem = async (req, res, next) => {
  try {
    const {
      title,
      type,
      category,
      location,
      locationDetail,
      date,
      timeFrame,
      description,
      rewardNotes,
      custodyPoint,
    } = req.body;

    // Server-side validation
    if (!title || !type || !category || !location || !date || !description) {
      return res.status(400).json({
        success: false,
        message:
          'Title, type (Lost/Found), category, location, date, and description are required.',
      });
    }

    if (!['Lost', 'Found'].includes(type)) {
      return res.status(400).json({
        success: false,
        message: "Type must be either 'Lost' or 'Found'.",
      });
    }

    let imagePath = '';
    if (req.file) {
      // Store relative path for web access e.g. /uploads/filename.jpg
      imagePath = `/uploads/${req.file.filename}`;
    }

    const item = new Item({
      title: title.trim(),
      type,
      category: category.toLowerCase().trim(),
      location: location.trim(),
      locationDetail: locationDetail ? locationDetail.trim() : '',
      date: new Date(date),
      timeFrame: timeFrame || 'Unknown',
      description: description.trim(),
      rewardNotes: rewardNotes ? rewardNotes.trim() : '',
      custodyPoint: custodyPoint ? custodyPoint.trim() : '',
      imagePath,
      postedBy: req.user._id,
      status: 'Active',
    });

    await item.save();

    await item.populate('postedBy', 'name role department createdAt');

    return res.status(201).json({
      success: true,
      message: `${type} item listing published successfully.`,
      item: sanitizeItem(item),
    });
  } catch (err) {
    next(err);
  }
};

// PUT /api/items/:id - Edit Item Listing
const updateItem = async (req, res, next) => {
  try {
    const { id } = req.params;
    const item = await Item.findById(id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found.',
      });
    }

    // Ownership enforcement
    if (item.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Forbidden: You can only edit your own listings.',
      });
    }

    const {
      title,
      type,
      category,
      location,
      locationDetail,
      date,
      timeFrame,
      description,
      rewardNotes,
      custodyPoint,
      status,
    } = req.body;

    if (title) item.title = title.trim();
    if (type && ['Lost', 'Found'].includes(type)) item.type = type;
    if (category) item.category = category.toLowerCase().trim();
    if (location) item.location = location.trim();
    if (locationDetail !== undefined) item.locationDetail = locationDetail.trim();
    if (date) item.date = new Date(date);
    if (timeFrame) item.timeFrame = timeFrame;
    if (description) item.description = description.trim();
    if (rewardNotes !== undefined) item.rewardNotes = rewardNotes.trim();
    if (custodyPoint !== undefined) item.custodyPoint = custodyPoint.trim();

    if (status && ['Active', 'Resolved'].includes(status)) {
      item.status = status;
      if (status === 'Resolved' && !item.resolvedAt) {
        item.resolvedAt = new Date();
      } else if (status === 'Active') {
        item.resolvedAt = null;
      }
    }

    if (req.file) {
      item.imagePath = `/uploads/${req.file.filename}`;
    }

    await item.save();
    await item.populate('postedBy', 'name role department createdAt');

    return res.json({
      success: true,
      message: 'Item listing updated successfully.',
      item: sanitizeItem(item),
    });
  } catch (err) {
    next(err);
  }
};

// PATCH /api/items/:id/status - Toggle or Set Item Status
const updateItemStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status || !['Active', 'Resolved'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Status must be either 'Active' or 'Resolved'.",
      });
    }

    const item = await Item.findById(id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found.',
      });
    }

    // Ownership check
    if (item.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Forbidden: You can only update your own listings.',
      });
    }

    item.status = status;
    item.resolvedAt = status === 'Resolved' ? new Date() : null;
    await item.save();

    return res.json({
      success: true,
      message: `Item marked as ${status}.`,
      item: sanitizeItem(item),
    });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/items/:id - Delete Item Listing
const deleteItem = async (req, res, next) => {
  try {
    const { id } = req.params;
    const item = await Item.findById(id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found.',
      });
    }

    // Ownership check
    if (item.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Forbidden: You can only delete your own listings.',
      });
    }

    // Delete item and any associated claims
    await Promise.all([
      Item.findByIdAndDelete(id),
      Claim.deleteMany({ item: id }),
    ]);

    return res.json({
      success: true,
      message: 'Item listing deleted successfully.',
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/items/my-posts - Get All Posts Belonging to Current User
const getMyPosts = async (req, res, next) => {
  try {
    const userId = req.user._id;

    const items = await Item.find({ postedBy: userId }).sort('-createdAt');

    // Attach count of received inquiries/claims for each item
    const itemsWithClaims = await Promise.all(
      items.map(async (item) => {
        const claimsCount = await Claim.countDocuments({ item: item._id });
        const itemObj = sanitizeItem(item);
        itemObj.claimsCount = claimsCount;
        return itemObj;
      })
    );

    return res.json({
      success: true,
      items: itemsWithClaims,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getItems,
  getItemById,
  createItem,
  updateItem,
  updateItemStatus,
  deleteItem,
  getMyPosts,
};

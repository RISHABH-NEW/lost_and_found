const express = require('express');
const router = express.Router();
const {
  getItems,
  getItemById,
  createItem,
  updateItem,
  updateItemStatus,
  deleteItem,
  getMyPosts,
} = require('../controllers/itemController');
const { requireAuth, optionalAuth } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Public catalog routes (with optional auth to detect if viewer is owner)
router.get('/', optionalAuth, getItems);
router.get('/my-posts', requireAuth, getMyPosts);
router.get('/:id', optionalAuth, getItemById);

// Protected routes (require auth)
router.post('/', requireAuth, upload.single('image'), createItem);
router.put('/:id', requireAuth, upload.single('image'), updateItem);
router.patch('/:id/status', requireAuth, updateItemStatus);
router.delete('/:id', requireAuth, deleteItem);

module.exports = router;

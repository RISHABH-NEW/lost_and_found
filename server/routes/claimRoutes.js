const express = require('express');
const router = express.Router();
const {
  createClaim,
  getReceivedClaims,
  getItemClaims,
  updateClaimStatus,
} = require('../controllers/claimController');
const { requireAuth } = require('../middleware/auth');

router.post('/', requireAuth, createClaim);
router.get('/received', requireAuth, getReceivedClaims);
router.get('/item/:itemId', requireAuth, getItemClaims);
router.patch('/:id/status', requireAuth, updateClaimStatus);

module.exports = router;

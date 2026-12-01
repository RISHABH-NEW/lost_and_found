const express = require('express');
const router = express.Router();
const { updateProfile } = require('../controllers/userController');
const { requireAuth } = require('../middleware/auth');

router.put('/profile', requireAuth, updateProfile);

module.exports = router;

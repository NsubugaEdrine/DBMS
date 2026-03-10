const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analyticsController');
const auth = require('../middleware/auth');

// @route   GET api/analytics/stats
// @desc    Get dashboard stats
// @access  Private (Admin only)
router.get('/stats', auth, analyticsController.getStats);

module.exports = router;

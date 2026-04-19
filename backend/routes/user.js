const express = require('express');
const router = express.Router();
const { getSavedAPIs, getTestedAPIs } = require('../controllers/userController');
const { protect } = require('../middleware/auth');

router.get('/saved-apis', protect, getSavedAPIs);
router.get('/tested-apis', protect, getTestedAPIs);

module.exports = router;

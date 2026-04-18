const express = require('express');
const router = express.Router();
const { getAllAPIs, getAPIById, testAPI, generateCode, saveAPI } = require('../controllers/apiController');
const { protect } = require('../middleware/auth');

router.get('/', getAllAPIs);
router.get('/:id', getAPIById);
router.post('/:id/generate-code', generateCode);
router.post('/:id/test', protect, testAPI);
router.post('/:id/save', protect, saveAPI);

module.exports = router;

const express = require('express');
const router = express.Router();
const { getAllAPIs, getAPIById, testAPI, generateCode, saveAPI, unsaveAPI } = require('../controllers/apiController');
const { protect } = require('../middleware/auth');

router.get('/', getAllAPIs);
router.get('/:id', getAPIById);
router.post('/:id/generate-code', generateCode);
router.post('/:id/test', testAPI);
router.post('/:id/save', protect, saveAPI);
router.delete('/:id/save', protect, unsaveAPI);

module.exports = router;

const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { createMonitor, getUserMonitors, updateMonitor, deleteMonitor } = require('../controllers/monitorController');

router.post('/', protect, createMonitor);
router.get('/', protect, getUserMonitors);
router.put('/:id', protect, updateMonitor);
router.delete('/:id', protect, deleteMonitor);

module.exports = router;

const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  createCollection,
  getUserCollections,
  getCollectionById,
  updateCollection,
  deleteCollection,
  addApiToCollection,
  removeApiFromCollection,
  exportCollection
} = require('../controllers/collectionController');

router.post('/', protect, createCollection);
router.get('/', protect, getUserCollections);
router.get('/:id', protect, getCollectionById);
router.put('/:id', protect, updateCollection);
router.delete('/:id', protect, deleteCollection);
router.post('/:id/apis', protect, addApiToCollection);
router.delete('/:id/apis/:apiId', protect, removeApiFromCollection);
router.get('/:id/export', protect, exportCollection);

module.exports = router;

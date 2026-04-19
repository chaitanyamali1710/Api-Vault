const Collection = require('../models/Collection');
const API = require('../models/API');

exports.createCollection = async (req, res) => {
  try {
    const { name, description } = req.body;
    if (!name) return res.status(400).json({ success: false, message: 'Name is required' });
    const collection = await Collection.create({ name, description, owner: req.user.id });
    res.status(201).json({ success: true, data: collection });
  } catch (error) {
    console.error('Create collection error:', error);
    res.status(500).json({ success: false, message: 'Error creating collection', error: error.message });
  }
};

exports.getUserCollections = async (req, res) => {
  try {
    const collections = await Collection.find({ owner: req.user.id }).populate('apis');
    res.status(200).json({ success: true, data: collections });
  } catch (error) {
    console.error('Get collections error:', error);
    res.status(500).json({ success: false, message: 'Error fetching collections', error: error.message });
  }
};

exports.getCollectionById = async (req, res) => {
  try {
    const collection = await Collection.findById(req.params.id).populate('apis');
    if (!collection) return res.status(404).json({ success: false, message: 'Collection not found' });
    if (collection.owner.toString() !== req.user.id) return res.status(403).json({ success: false, message: 'Not authorized' });
    res.status(200).json({ success: true, data: collection });
  } catch (error) {
    console.error('Get collection error:', error);
    res.status(500).json({ success: false, message: 'Error fetching collection', error: error.message });
  }
};

exports.updateCollection = async (req, res) => {
  try {
    const { name, description } = req.body;
    const collection = await Collection.findById(req.params.id);
    if (!collection) return res.status(404).json({ success: false, message: 'Collection not found' });
    if (collection.owner.toString() !== req.user.id) return res.status(403).json({ success: false, message: 'Not authorized' });
    if (name) collection.name = name;
    if (description !== undefined) collection.description = description;
    await collection.save();
    res.status(200).json({ success: true, data: collection });
  } catch (error) {
    console.error('Update collection error:', error);
    res.status(500).json({ success: false, message: 'Error updating collection', error: error.message });
  }
};

exports.deleteCollection = async (req, res) => {
  try {
    const collection = await Collection.findById(req.params.id);
    if (!collection) return res.status(404).json({ success: false, message: 'Collection not found' });
    if (collection.owner.toString() !== req.user.id) return res.status(403).json({ success: false, message: 'Not authorized' });
    await Collection.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: 'Collection deleted' });
  } catch (error) {
    console.error('Delete collection error:', error);
    res.status(500).json({ success: false, message: 'Error deleting collection', error: error.message });
  }
};

exports.addApiToCollection = async (req, res) => {
  try {
    const collection = await Collection.findById(req.params.id);
    if (!collection) return res.status(404).json({ success: false, message: 'Collection not found' });
    if (collection.owner.toString() !== req.user.id) return res.status(403).json({ success: false, message: 'Not authorized' });
    const { apiId } = req.body;
    const api = await API.findById(apiId);
    if (!api) return res.status(404).json({ success: false, message: 'API not found' });
    if (!collection.apis.includes(api._id)) collection.apis.push(api._id);
    await collection.save();
    res.status(200).json({ success: true, data: collection });
  } catch (error) {
    console.error('Add API to collection error:', error);
    res.status(500).json({ success: false, message: 'Error adding API', error: error.message });
  }
};

exports.removeApiFromCollection = async (req, res) => {
  try {
    const collection = await Collection.findById(req.params.id);
    if (!collection) return res.status(404).json({ success: false, message: 'Collection not found' });
    if (collection.owner.toString() !== req.user.id) return res.status(403).json({ success: false, message: 'Not authorized' });
    const apiId = req.params.apiId;
    collection.apis = collection.apis.filter(a => a.toString() !== apiId);
    await collection.save();
    res.status(200).json({ success: true, data: collection });
  } catch (error) {
    console.error('Remove API from collection error:', error);
    res.status(500).json({ success: false, message: 'Error removing API', error: error.message });
  }
};

exports.exportCollection = async (req, res) => {
  try {
    const collection = await Collection.findById(req.params.id).populate('apis');
    if (!collection) return res.status(404).json({ success: false, message: 'Collection not found' });
    if (collection.owner.toString() !== req.user.id) return res.status(403).json({ success: false, message: 'Not authorized' });

    // Build a simple Postman v2.1 collection
    const postman = {
      info: {
        name: collection.name,
        description: collection.description || '',
        schema: 'https://schema.getpostman.com/json/collection/v2.1.0/collection.json'
      },
      item: []
    };

    collection.apis.forEach(api => {
      (api.endpoints || []).forEach(ep => {
        postman.item.push({
          name: `${api.name} ${ep.method} ${ep.path}`,
          request: {
            method: ep.method,
            header: [],
            url: { raw: `${api.baseURL}${ep.path}`, host: [api.baseURL], path: [ep.path] }
          }
        });
      });
    });

    res.setHeader('Content-Disposition', `attachment; filename="${collection.name.replace(/\s+/g,'_')}_postman.json"`);
    res.status(200).json({ success: true, data: postman });
  } catch (error) {
    console.error('Export collection error:', error);
    res.status(500).json({ success: false, message: 'Error exporting collection', error: error.message });
  }
};

module.exports = exports;

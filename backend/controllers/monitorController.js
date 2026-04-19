const Monitor = require('../models/Monitor');
const { scheduleMonitor, cancelMonitor } = require('../monitors/scheduler');

exports.createMonitor = async (req, res) => {
  try {
    const { name, api, endpoint, intervalMinutes, webhookUrl, enabled } = req.body;
    if (!name || !api) return res.status(400).json({ success: false, message: 'Name and api are required' });
    const monitor = await Monitor.create({ name, api, endpoint, intervalMinutes: intervalMinutes || 5, webhookUrl, enabled: enabled !== false, owner: req.user.id });
    if (monitor.enabled) scheduleMonitor(monitor);
    res.status(201).json({ success: true, data: monitor });
  } catch (error) {
    console.error('Create monitor error:', error);
    res.status(500).json({ success: false, message: 'Error creating monitor', error: error.message });
  }
};

exports.getUserMonitors = async (req, res) => {
  try {
    const monitors = await Monitor.find({ owner: req.user.id }).populate('api');
    res.status(200).json({ success: true, data: monitors });
  } catch (error) {
    console.error('Get monitors error:', error);
    res.status(500).json({ success: false, message: 'Error fetching monitors', error: error.message });
  }
};

exports.updateMonitor = async (req, res) => {
  try {
    const monitor = await Monitor.findById(req.params.id);
    if (!monitor) return res.status(404).json({ success: false, message: 'Monitor not found' });
    if (monitor.owner.toString() !== req.user.id) return res.status(403).json({ success: false, message: 'Not authorized' });
    Object.assign(monitor, req.body);
    await monitor.save();
    cancelMonitor(monitor._id.toString());
    if (monitor.enabled) scheduleMonitor(monitor);
    res.status(200).json({ success: true, data: monitor });
  } catch (error) {
    console.error('Update monitor error:', error);
    res.status(500).json({ success: false, message: 'Error updating monitor', error: error.message });
  }
};

exports.deleteMonitor = async (req, res) => {
  try {
    const monitor = await Monitor.findById(req.params.id);
    if (!monitor) return res.status(404).json({ success: false, message: 'Monitor not found' });
    if (monitor.owner.toString() !== req.user.id) return res.status(403).json({ success: false, message: 'Not authorized' });
    cancelMonitor(monitor._id.toString());
    await monitor.remove();
    res.status(200).json({ success: true, message: 'Monitor deleted' });
  } catch (error) {
    console.error('Delete monitor error:', error);
    res.status(500).json({ success: false, message: 'Error deleting monitor', error: error.message });
  }
};

module.exports = exports;

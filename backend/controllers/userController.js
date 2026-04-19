const User = require('../models/User');

exports.getSavedAPIs = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate({
      path: 'savedAPIs',
      populate: { path: 'addedBy', select: 'name email' }
    });
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.status(200).json({ success: true, data: user.savedAPIs });
  } catch (error) {
    console.error('Get saved APIs error:', error);
    res.status(500).json({ success: false, message: 'Error fetching saved APIs', error: error.message });
  }
};

exports.getTestedAPIs = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate({
      path: 'testedAPIs',
      populate: { path: 'addedBy', select: 'name email' }
    });
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.status(200).json({ success: true, data: user.testedAPIs });
  } catch (error) {
    console.error('Get tested APIs error:', error);
    res.status(500).json({ success: false, message: 'Error fetching tested APIs', error: error.message });
  }
};

module.exports = exports;

const Worker = require('../models/Worker');
const RecommendationEngine = require('../services/recommendationEngine');

// @desc    Get AI-recommended workers
// @route   GET /api/recommend
// @access  Public
const getRecommendations = async (req, res, next) => {
  try {
    const { lat, lng, service, limit = 10 } = req.query;

    if (!lat || !lng) {
      return res.status(400).json({ success: false, message: 'Location required' });
    }

    let query = { 'availability.isAvailable': true };
    if (service) query.services = service;

    const workers = await Worker.find(query);
    const engine = new RecommendationEngine(workers, parseFloat(lat), parseFloat(lng));
    const recommendations = engine.getRecommendations(parseInt(limit));

    res.status(200).json({ success: true, recommendations });
  } catch (error) {
    next(error);
  }
};

module.exports = { getRecommendations };

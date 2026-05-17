const Worker = require('../models/Worker');
const calcDistance = require('../utils/calcDistance');

// @desc    Search workers
// @route   GET /api/search
// @access  Public
const searchWorkers = async (req, res, next) => {
  try {
    const { q, category, lat, lng, radius = 25, minRating, maxPrice, sort } = req.query;
    let query = {};

    if (q) {
      query.$or = [
        { name: { $regex: q, $options: 'i' } },
        { bio: { $regex: q, $options: 'i' } },
        { skills: { $regex: q, $options: 'i' } },
      ];
    }

    if (category) query.services = category;
    if (minRating) query.rating = { $gte: parseFloat(minRating) };
    if (maxPrice) query['pricing.hourly'] = { $lte: parseFloat(maxPrice) };

    if (lat && lng) {
      query.location = {
        $near: {
          $geometry: { type: 'Point', coordinates: [parseFloat(lng), parseFloat(lat)] },
          $maxDistance: parseFloat(radius) * 1000,
        },
      };
    }

    let sortOption = { rating: -1 };
    if (sort === 'price-low') sortOption = { 'pricing.hourly': 1 };
    if (sort === 'price-high') sortOption = { 'pricing.hourly': -1 };
    if (sort === 'experience') sortOption = { experience: -1 };
    if (sort === 'newest') sortOption = { createdAt: -1 };

    const workers = await Worker.find(query).sort(sortOption).limit(30);

    let results = workers;
    if (lat && lng) {
      results = workers.map((w) => {
        const distance = calcDistance(parseFloat(lat), parseFloat(lng), w.location?.coordinates?.[1] || 0, w.location?.coordinates?.[0] || 0);
        return { ...w.toObject(), distance };
      });
    }

    res.status(200).json({ success: true, count: results.length, workers: results });
  } catch (error) {
    next(error);
  }
};

// @desc    Get search suggestions
// @route   GET /api/search/suggestions
// @access  Public
const getSuggestions = async (req, res, next) => {
  try {
    const { q } = req.query;
    if (!q || q.length < 2) return res.status(200).json({ success: true, suggestions: [] });

    const workers = await Worker.find({
      $or: [
        { name: { $regex: q, $options: 'i' } },
        { skills: { $regex: q, $options: 'i' } },
      ],
    }).select('name services skills').limit(5);

    const categories = ['electrician', 'plumber', 'ac-repair', 'carpenter', 'painter', 'cleaner', 'mechanic', 'pest-control'];
    const matchingServices = categories.filter((s) => s.includes(q.toLowerCase()));

    res.status(200).json({
      success: true,
      suggestions: {
        workers: workers.map((w) => ({ id: w._id, name: w.name, services: w.services })),
        services: matchingServices,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { searchWorkers, getSuggestions };

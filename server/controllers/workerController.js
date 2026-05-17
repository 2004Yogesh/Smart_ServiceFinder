const Worker = require('../models/Worker');
const calcDistance = require('../utils/calcDistance');

// @desc    Get all workers
// @route   GET /api/workers
// @access  Public
const getWorkers = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12;
    const skip = (page - 1) * limit;

    let query = {};

    // Filter by service
    if (req.query.service) {
      query.services = req.query.service;
    }

    // Filter by availability
    if (req.query.available === 'true') {
      query['availability.isAvailable'] = true;
    }

    // Filter by minimum rating
    if (req.query.minRating) {
      query.rating = { $gte: parseFloat(req.query.minRating) };
    }

    const total = await Worker.countDocuments(query);
    const workers = await Worker.find(query)
      .sort({ rating: -1, completedJobs: -1 })
      .skip(skip)
      .limit(limit);

    res.status(200).json({
      success: true,
      count: workers.length,
      total,
      page,
      pages: Math.ceil(total / limit),
      workers,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single worker
// @route   GET /api/workers/:id
// @access  Public
const getWorkerById = async (req, res, next) => {
  try {
    const worker = await Worker.findById(req.params.id);

    if (!worker) {
      return res.status(404).json({ success: false, message: 'Worker not found' });
    }

    res.status(200).json({ success: true, worker });
  } catch (error) {
    next(error);
  }
};

// @desc    Get nearby workers
// @route   GET /api/workers/nearby
// @access  Public
const getNearbyWorkers = async (req, res, next) => {
  try {
    const { lat, lng, radius = 25, service } = req.query;

    if (!lat || !lng) {
      return res.status(400).json({
        success: false,
        message: 'Please provide latitude and longitude',
      });
    }

    const maxDistance = (parseFloat(radius) || 25) * 1000; // Convert km to meters

    let query = {
      location: {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(lng), parseFloat(lat)],
          },
          $maxDistance: maxDistance,
        },
      },
    };

    if (service) {
      query.services = service;
    }

    const workers = await Worker.find(query).limit(20);

    // Add distance to each worker
    const workersWithDistance = workers.map((worker) => {
      const distance = calcDistance(
        parseFloat(lat),
        parseFloat(lng),
        worker.location.coordinates[1],
        worker.location.coordinates[0]
      );
      return { ...worker.toObject(), distance };
    });

    res.status(200).json({
      success: true,
      count: workersWithDistance.length,
      workers: workersWithDistance,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update worker profile
// @route   PUT /api/workers/profile
// @access  Private (worker only)
const updateWorkerProfile = async (req, res, next) => {
  try {
    const updates = req.body;
    delete updates.password;
    delete updates.rating;
    delete updates.reviewCount;

    const worker = await Worker.findByIdAndUpdate(req.user.id, updates, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({ success: true, worker });
  } catch (error) {
    next(error);
  }
};

// @desc    Upload worker avatar
// @route   POST /api/workers/avatar
// @access  Private (worker only)
const uploadWorkerAvatar = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Please upload an image' });
    }

    const avatarPath = `/uploads/${req.file.filename}`;
    const worker = await Worker.findByIdAndUpdate(
      req.user.id,
      { avatar: avatarPath },
      { new: true }
    );

    res.status(200).json({ success: true, avatar: avatarPath, worker });
  } catch (error) {
    next(error);
  }
};

// @desc    Get top rated workers
// @route   GET /api/workers/top
// @access  Public
const getTopWorkers = async (req, res, next) => {
  try {
    const workers = await Worker.find({ reviewCount: { $gte: 1 } })
      .sort({ rating: -1 })
      .limit(8);

    res.status(200).json({ success: true, workers });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getWorkers,
  getWorkerById,
  getNearbyWorkers,
  updateWorkerProfile,
  uploadWorkerAvatar,
  getTopWorkers,
};

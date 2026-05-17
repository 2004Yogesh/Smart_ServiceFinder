const Review = require('../models/Review');

// @desc    Create a review
// @route   POST /api/reviews
// @access  Private (user only)
const createReview = async (req, res, next) => {
  try {
    const { workerId, bookingId, rating, comment } = req.body;

    // Check if user already reviewed this worker
    const existing = await Review.findOne({ user: req.user.id, worker: workerId });
    if (existing) {
      return res.status(400).json({ success: false, message: 'You already reviewed this worker' });
    }

    const review = await Review.create({
      user: req.user.id,
      worker: workerId,
      booking: bookingId,
      rating,
      comment,
    });

    const populated = await Review.findById(review._id).populate('user', 'name avatar');

    res.status(201).json({ success: true, review: populated });
  } catch (error) {
    next(error);
  }
};

// @desc    Get reviews for a worker
// @route   GET /api/reviews/:workerId
// @access  Public
const getWorkerReviews = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const total = await Review.countDocuments({ worker: req.params.workerId });
    const reviews = await Review.find({ worker: req.params.workerId })
      .populate('user', 'name avatar')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.status(200).json({
      success: true,
      count: reviews.length,
      total,
      page,
      pages: Math.ceil(total / limit),
      reviews,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { createReview, getWorkerReviews };

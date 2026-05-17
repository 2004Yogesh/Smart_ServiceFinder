const User = require('../models/User');
const Favorite = require('../models/Favorite');

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
const updateProfile = async (req, res, next) => {
  try {
    const { name, phone, location, avatar } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { name, phone, location, avatar },
      { new: true, runValidators: true }
    );

    res.status(200).json({ success: true, user });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user favorites
// @route   GET /api/users/favorites
// @access  Private
const getFavorites = async (req, res, next) => {
  try {
    const favorites = await Favorite.find({ user: req.user.id }).populate('worker');
    res.status(200).json({ success: true, favorites });
  } catch (error) {
    next(error);
  }
};

// @desc    Add worker to favorites
// @route   POST /api/users/favorites/:workerId
// @access  Private
const addFavorite = async (req, res, next) => {
  try {
    const { workerId } = req.params;

    const existing = await Favorite.findOne({ user: req.user.id, worker: workerId });
    if (existing) {
      return res.status(400).json({ success: false, message: 'Already in favorites' });
    }

    const favorite = await Favorite.create({ user: req.user.id, worker: workerId });
    res.status(201).json({ success: true, favorite });
  } catch (error) {
    next(error);
  }
};

// @desc    Remove worker from favorites
// @route   DELETE /api/users/favorites/:workerId
// @access  Private
const removeFavorite = async (req, res, next) => {
  try {
    await Favorite.findOneAndDelete({ user: req.user.id, worker: req.params.workerId });
    res.status(200).json({ success: true, message: 'Removed from favorites' });
  } catch (error) {
    next(error);
  }
};

// @desc    Upload avatar
// @route   POST /api/users/avatar
// @access  Private
const uploadAvatar = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Please upload an image' });
    }

    const avatarPath = `/uploads/${req.file.filename}`;
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { avatar: avatarPath },
      { new: true }
    );

    res.status(200).json({ success: true, avatar: avatarPath, user });
  } catch (error) {
    next(error);
  }
};

module.exports = { updateProfile, getFavorites, addFavorite, removeFavorite, uploadAvatar };

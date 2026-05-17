const User = require('../models/User');
const Worker = require('../models/Worker');
const generateToken = require('../utils/generateToken');

// @desc    Register user or worker
// @route   POST /api/auth/register
// @access  Public
const register = async (req, res, next) => {
  try {
    const { name, email, password, phone, role, services, experience, pricing, bio, location } = req.body;

    if (role === 'worker') {
      // Check if worker already exists
      const existingWorker = await Worker.findOne({ email });
      if (existingWorker) {
        return res.status(400).json({ success: false, message: 'Email already registered' });
      }

      const worker = await Worker.create({
        name,
        email,
        password,
        phone,
        services: services || [],
        experience: experience || 0,
        pricing: pricing || { hourly: 500, minimum: 200, currency: 'INR' },
        bio: bio || '',
        location: location || { type: 'Point', coordinates: [0, 0] },
      });

      const token = generateToken(worker._id, 'worker');

      res.status(201).json({
        success: true,
        token,
        user: {
          id: worker._id,
          name: worker.name,
          email: worker.email,
          role: 'worker',
          avatar: worker.avatar,
        },
      });
    } else {
      // Check if user already exists
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ success: false, message: 'Email already registered' });
      }

      const user = await User.create({
        name,
        email,
        password,
        phone,
        location: location || { type: 'Point', coordinates: [0, 0] },
      });

      const token = generateToken(user._id, 'user');

      res.status(201).json({
        success: true,
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: 'user',
          avatar: user.avatar,
        },
      });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Login user or worker
// @route   POST /api/auth/login
// @access  Public
const login = async (req, res, next) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password' });
    }

    let account;
    let accountRole;

    if (role === 'worker') {
      account = await Worker.findOne({ email }).select('+password');
      accountRole = 'worker';
    } else {
      account = await User.findOne({ email }).select('+password');
      accountRole = 'user';
    }

    if (!account) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const isMatch = await account.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const token = generateToken(account._id, accountRole);

    res.status(200).json({
      success: true,
      token,
      user: {
        id: account._id,
        name: account.name,
        email: account.email,
        role: accountRole,
        avatar: account.avatar,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get current user profile
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res, next) => {
  try {
    let account;

    if (req.user.role === 'worker') {
      account = await Worker.findById(req.user.id);
    } else {
      account = await User.findById(req.user.id).populate('favorites');
    }

    if (!account) {
      return res.status(404).json({ success: false, message: 'Account not found' });
    }

    res.status(200).json({
      success: true,
      user: { ...account.toObject(), role: req.user.role },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { register, login, getMe };

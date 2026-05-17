const Booking = require('../models/Booking');
const Worker = require('../models/Worker');

// @desc    Create a booking
// @route   POST /api/bookings
// @access  Private (user only)
const createBooking = async (req, res, next) => {
  try {
    const { workerId, service, date, timeSlot, notes, address } = req.body;

    const worker = await Worker.findById(workerId);
    if (!worker) {
      return res.status(404).json({ success: false, message: 'Worker not found' });
    }

    const booking = await Booking.create({
      user: req.user.id,
      worker: workerId,
      service,
      date,
      timeSlot,
      notes,
      address,
      price: worker.pricing?.hourly || 0,
    });

    const populated = await Booking.findById(booking._id)
      .populate('user', 'name email phone avatar')
      .populate('worker', 'name email phone avatar services pricing');

    res.status(201).json({ success: true, booking: populated });
  } catch (error) {
    next(error);
  }
};

// @desc    Get bookings for current user/worker
// @route   GET /api/bookings
// @access  Private
const getBookings = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    let query = {};
    if (req.user.role === 'worker') {
      query.worker = req.user.id;
    } else {
      query.user = req.user.id;
    }

    if (req.query.status) {
      query.status = req.query.status;
    }

    const total = await Booking.countDocuments(query);
    const bookings = await Booking.find(query)
      .populate('user', 'name email phone avatar')
      .populate('worker', 'name email phone avatar services pricing')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.status(200).json({
      success: true,
      count: bookings.length,
      total,
      page,
      pages: Math.ceil(total / limit),
      bookings,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single booking
// @route   GET /api/bookings/:id
// @access  Private
const getBookingById = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('user', 'name email phone avatar')
      .populate('worker', 'name email phone avatar services pricing');

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    res.status(200).json({ success: true, booking });
  } catch (error) {
    next(error);
  }
};

// @desc    Update booking status
// @route   PUT /api/bookings/:id/status
// @access  Private
const updateBookingStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const validStatuses = ['pending', 'accepted', 'in-progress', 'completed', 'cancelled'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    booking.status = status;

    // If completed, increment worker's completed jobs
    if (status === 'completed') {
      await Worker.findByIdAndUpdate(booking.worker, {
        $inc: { completedJobs: 1 },
      });
    }

    await booking.save();

    const populated = await Booking.findById(booking._id)
      .populate('user', 'name email phone avatar')
      .populate('worker', 'name email phone avatar services pricing');

    res.status(200).json({ success: true, booking: populated });
  } catch (error) {
    next(error);
  }
};

module.exports = { createBooking, getBookings, getBookingById, updateBookingStatus };

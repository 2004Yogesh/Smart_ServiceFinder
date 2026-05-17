const Message = require('../models/Message');

// @desc    Get messages for a chat room
// @route   GET /api/messages/:roomId
// @access  Private
const getMessages = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 50;
    const skip = (page - 1) * limit;

    const total = await Message.countDocuments({ roomId: req.params.roomId });
    const messages = await Message.find({ roomId: req.params.roomId })
      .sort({ createdAt: 1 })
      .skip(skip)
      .limit(limit);

    res.status(200).json({
      success: true,
      count: messages.length,
      total,
      page,
      messages,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Send a message (REST fallback)
// @route   POST /api/messages
// @access  Private
const sendMessage = async (req, res, next) => {
  try {
    const { roomId, text } = req.body;

    const message = await Message.create({
      roomId,
      sender: {
        id: req.user.id,
        name: req.user.name,
        role: req.user.role,
      },
      text,
    });

    res.status(201).json({ success: true, message });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user's chat rooms
// @route   GET /api/messages/rooms
// @access  Private
const getChatRooms = async (req, res, next) => {
  try {
    const userId = req.user.id;

    // Find all unique rooms for this user
    const messages = await Message.aggregate([
      {
        $match: {
          $or: [
            { 'sender.id': userId },
            { roomId: { $regex: userId } },
          ],
        },
      },
      {
        $group: {
          _id: '$roomId',
          lastMessage: { $last: '$text' },
          lastTimestamp: { $last: '$createdAt' },
          senderName: { $last: '$sender.name' },
          unreadCount: {
            $sum: {
              $cond: [
                { $and: [{ $ne: ['$sender.id', userId] }, { $eq: ['$read', false] }] },
                1,
                0,
              ],
            },
          },
        },
      },
      { $sort: { lastTimestamp: -1 } },
    ]);

    res.status(200).json({ success: true, rooms: messages });
  } catch (error) {
    next(error);
  }
};

module.exports = { getMessages, sendMessage, getChatRooms };

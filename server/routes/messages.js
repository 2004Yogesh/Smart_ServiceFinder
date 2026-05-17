const express = require('express');
const router = express.Router();
const { getMessages, sendMessage, getChatRooms } = require('../controllers/messageController');
const { protect } = require('../middleware/auth');

router.get('/rooms', protect, getChatRooms);
router.get('/:roomId', protect, getMessages);
router.post('/', protect, sendMessage);

module.exports = router;

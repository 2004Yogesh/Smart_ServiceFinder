const express = require('express');
const router = express.Router();
const { updateProfile, getFavorites, addFavorite, removeFavorite, uploadAvatar } = require('../controllers/userController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.put('/profile', protect, updateProfile);
router.get('/favorites', protect, getFavorites);
router.post('/favorites/:workerId', protect, addFavorite);
router.delete('/favorites/:workerId', protect, removeFavorite);
router.post('/avatar', protect, upload.single('avatar'), uploadAvatar);

module.exports = router;

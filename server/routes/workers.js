const express = require('express');
const router = express.Router();
const { getWorkers, getWorkerById, getNearbyWorkers, updateWorkerProfile, uploadWorkerAvatar, getTopWorkers } = require('../controllers/workerController');
const { protect } = require('../middleware/auth');
const { roleCheck } = require('../middleware/roleCheck');
const upload = require('../middleware/upload');

router.get('/top', getTopWorkers);
router.get('/nearby', getNearbyWorkers);
router.get('/', getWorkers);
router.get('/:id', getWorkerById);
router.put('/profile', protect, roleCheck('worker'), updateWorkerProfile);
router.post('/avatar', protect, roleCheck('worker'), upload.single('avatar'), uploadWorkerAvatar);

module.exports = router;

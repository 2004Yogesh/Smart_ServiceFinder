const express = require('express');
const router = express.Router();
const { searchWorkers, getSuggestions } = require('../controllers/searchController');

router.get('/', searchWorkers);
router.get('/suggestions', getSuggestions);

module.exports = router;

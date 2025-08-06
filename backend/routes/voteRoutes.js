const express = require('express');
const router = express.Router();
const { submitVote, getResults, getUserStatus } = require('../controllers/voteController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/', authMiddleware, submitVote);
router.get('/results', authMiddleware, getResults);
router.get('/status', authMiddleware, getUserStatus);

module.exports = router;
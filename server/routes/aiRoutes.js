const express = require('express');
const router = express.Router();
const { analyzeResume } = require('../controllers/aiController');
const auth = require('../middleware/authMiddleware');

// Seedha POST request, bina file upload ke
router.post('/analyze', auth, analyzeResume);

module.exports = router;
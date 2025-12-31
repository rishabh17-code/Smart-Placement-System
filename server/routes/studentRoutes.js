const express = require('express');
const router = express.Router();
const multer = require('multer');
const { storage } = require('../config/cloudinary');
const upload = multer({ storage: storage });
const auth = require('../middleware/authMiddleware');

// Yahan dono functions ko import karna zaroori hai
const { updateStudentProfile, getStudentProfile } = require('../controllers/studentController');

// Route for updating profile
router.post('/profile', auth, upload.single('resume'), updateStudentProfile);

// Route for getting profile (Ab ye error nahi dega)
router.get('/me', auth, getStudentProfile);

module.exports = router;
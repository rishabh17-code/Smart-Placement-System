const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');

// Sabhi functions ko import karein
const { 
  applyToJob, 
  getJobApplicants, 
  updateApplicationStatus, 
  getMyApplications 
} = require('../controllers/applicationController');

// 1. Student apply karega
router.post('/apply', auth, applyToJob);

// 2. Student apni applications track karega (Add this!)
router.get('/my-applications', auth, getMyApplications);

// 3. Recruiter status badlega
router.put('/status/:id', auth, updateApplicationStatus);

// 4. Recruiter job ke applicants dekhega
router.get('/job/:jobId', auth, getJobApplicants);

module.exports = router;
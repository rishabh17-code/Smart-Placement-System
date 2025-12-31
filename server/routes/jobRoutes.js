const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');

const { postJob, getAllJobs, deleteJob } = require('../controllers/jobController');

router.post('/', auth, postJob);
router.get('/', getAllJobs);
router.delete('/:id', auth, deleteJob); 

module.exports = router;
const express = require('express');
const router = express.Router();
const { createJob, getAllJobs, getJobById } = require('../controllers/jobController');
const auth = require('../middleware/authMiddleware'); // Import our auth middleware

// @route   POST api/jobs
// @desc    Create a new job posting
// @access  Private (Employer only)
router.post('/', auth, createJob);

// @route   GET api/jobs
// @desc    Get all job postings
// @access  Public
router.get('/', getAllJobs);

// @route   GET api/jobs/:id
// @desc    Get a single job by its ID
// @access  Public
router.get('/:id', getJobById);

module.exports = router;
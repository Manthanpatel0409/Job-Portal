const express = require('express');
const router = express.Router();
const { applyToJob, getMyApplications, getJobApplications } = require('../controllers/applicationController');
const auth = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

// @route   POST api/applications/:jobId/apply
// @desc    Apply to a job
// @access  Private (Candidate only)
router.post('/:jobId/apply', [auth, upload], applyToJob);

// @route   GET api/applications/my-applications
// @desc    Get all applications for the logged-in candidate
// @access  Private (Candidate only)
router.get('/my-applications', auth, getMyApplications);

// @route   GET api/applications/job/:jobId
// @desc    Get all applications for a specific job
// @access  Private (Employer of that job only)
router.get('/job/:jobId', auth, getJobApplications);

module.exports = router;
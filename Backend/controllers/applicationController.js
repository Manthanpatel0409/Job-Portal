const Application = require('../models/Application');
const Job = require('../models/Job');
const User = require('../models/User');

// --- Apply to a job ---
exports.applyToJob = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        // Ensure the user is a candidate
        if (user.role !== 'candidate') {
            return res.status(403).json({ msg: 'Only candidates can apply for jobs.' });
        }

        // Check if a file was uploaded
        if (!req.file) {
            return res.status(400).json({ msg: 'Resume file is required.' });
        }

        const newApplication = new Application({
            jobId: req.params.jobId,
            candidateId: req.user.id,
            resume: req.file.path // Save the path to the uploaded file
        });

        const application = await newApplication.save();
        res.status(201).json(application);

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// --- Get applications for the logged-in candidate ---
exports.getMyApplications = async (req, res) => {
    try {
        // Find applications and populate job details
        const applications = await Application.find({ candidateId: req.user.id })
            .populate('jobId', ['title', 'company']); // Get title and company from the Job model

        res.json(applications);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// --- Get applications for a specific job (for employers) ---
exports.getJobApplications = async (req, res) => {
    try {
        const job = await Job.findById(req.params.jobId);
        // Ensure the job exists
        if (!job) {
            return res.status(404).json({ msg: 'Job not found.' });
        }
        // Ensure the logged-in user is the one who posted the job
        if (job.postedBy.toString() !== req.user.id) {
            return res.status(403).json({ msg: 'User not authorized to view these applications.' });
        }

        const applications = await Application.find({ jobId: req.params.jobId })
            .populate('candidateId', ['name', 'email']); // Get name and email from User model

        res.json(applications);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
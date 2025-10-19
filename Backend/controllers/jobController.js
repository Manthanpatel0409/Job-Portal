const Job = require('../models/Job');
const User = require('../models/User');

// --- Create a new job ---
exports.createJob = async (req, res) => {
    try {
        // Find the user who is posting the job
        const user = await User.findById(req.user.id);

        // Check if the user is an employer
        if (user.role !== 'employer') {
            return res.status(403).json({ msg: 'Access denied. Only employers can post jobs.' });
        }

        // Get job details from the request body
        const { title, description, company, location } = req.body;

        // Create a new job instance
        const newJob = new Job({
            title,
            description,
            company,
            location,
            postedBy: req.user.id // Link the job to the logged-in employer
        });

        // Save the job to the database
        const job = await newJob.save();
        res.status(201).json(job);

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// --- Get all jobs ---
exports.getAllJobs = async (req, res) => {
    try {
        const jobs = await Job.find().sort({ createdAt: -1 }); // Get newest jobs first
        res.json(jobs);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// --- Get a single job by ID ---
exports.getJobById = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({ msg: 'Job not found' });
        }
        res.json(job);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
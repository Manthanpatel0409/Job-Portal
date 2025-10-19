const mongoose = require('mongoose');

const ApplicationSchema = new mongoose.Schema({
    jobId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Job', // Link to the Job model
        required: true
    },
    candidateId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', // Link to the User model (the candidate)
        required: true
    },
    resume: {
        type: String, // We will store the path to the uploaded resume file
        required: true
    },
    status: {
        type: String,
        enum: ['Applied', 'Viewed', 'Rejected', 'Accepted'],
        default: 'Applied' // The default status when an application is created
    }
}, { timestamps: true });

module.exports = mongoose.model('Application', ApplicationSchema);
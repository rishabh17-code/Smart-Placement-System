const Application = require('../models/Application');

const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');

exports.getMyApplications = async (req, res) => {
  try {
    // req.user.id humein auth middleware se milta hai
    // Hum 'job' field ko populate kar rahe hain taaki Job Title aur Company Name bhi mil sake
    const applications = await Application.find({ student: req.user.id })
      .populate('job', ['title', 'companyName', 'salary', 'location'])
      .sort({ appliedAt: -1 });

    res.json(applications);
  } catch (err) {
    console.error("GetMyApps Error:", err.message);
    res.status(500).send('Server Error');
  }
};

exports.applyToJob = async (req, res) => {
  try {
    const { jobId } = req.body;

    // Check karein ki kahin student ne pehle hi apply toh nahi kiya
    let existingApp = await Application.findOne({ job: jobId, student: req.user.id });
    if (existingApp) {
      return res.status(400).json({ msg: "Aap pehle hi is job par apply kar chuke hain!" });
    }

    const newApplication = new Application({
      job: jobId,
      student: req.user.id
    });

    await newApplication.save();
    res.json({ msg: "Application successful! 🎯" });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// Kisi specific job ke saare applicants ko dekhne ke liye
exports.getJobApplicants = async (req, res) => {
  try {
    // URL se Job ID lenge aur students ki details 'populate' karenge
    const applications = await Application.find({ job: req.params.jobId })
      .populate('student', ['name', 'email', 'aiScore', 'aiFeedback', 'resumeUrl']) 
      .sort({ appliedAt: -1 });

    res.json(applications);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};
// Application ka status update karne ke liye (Shortlist/Reject)
exports.updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const { id } = req.params; // Application ID

    // Sirf recruiter hi status change kar sakta hai
    if (req.user.role !== 'company') {
      return res.status(403).json({ msg: "Authorized only for companies" });
    }

    let application = await Application.findById(id);
    if (!application) return res.status(404).json({ msg: "Application not found" });

    application.status = status;
    await application.save();

    res.json({ msg: `Status updated to ${status} ✅`, application });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};
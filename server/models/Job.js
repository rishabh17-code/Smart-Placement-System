const mongoose = require('mongoose');

const JobSchema = new mongoose.Schema({
  company: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Jis recruiter ne job post ki hai
    required: true
  },
  companyName: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  requirements: [String], // Array of skills needed
  salary: { type: String },
  location: { type: String, default: 'Remote' },
  postedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Job', JobSchema);
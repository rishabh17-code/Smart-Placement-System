const mongoose = require('mongoose');

const StudentSchema = new mongoose.Schema({
  user: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User',
    required: true // Har student profile kisi user se judi honi chahiye
  },
  rollNo: { type: String, required: true },
  branch: { type: String, required: true },
  cgpa: { type: Number, required: true },
  skills: [String], 
  
  // Naming consistency ke liye 'resumeUrl' kar diya hai
  resumeUrl: { type: String }, 
  
  aiScore: { type: Number, default: 0 }, 
  aiFeedback: { type: String }
}, { timestamps: true }); // Isse createdAt aur updatedAt fields apne aap ban jayenge

module.exports = mongoose.model('Student', StudentSchema);
const Student = require('../models/Student');

exports.updateStudentProfile = async (req, res) => {
  try {
    const { rollNo, branch, cgpa, skills, aiScore, aiFeedback } = req.body;

    // 1. Cloudinary se milne wala link 'req.file.path' mein hota hai
    const resumeUrl = req.file ? req.file.path : null;

    // 2. Skills ko array mein convert karein (agar comma-separated string hai)
    // Example: "React, Node" -> ["React", "Node"]
    const skillsArray = typeof skills === 'string' 
      ? skills.split(',').map(skill => skill.trim()) 
      : skills;

    // 3. Database update logic
    let profile = await Student.findOneAndUpdate(
      { user: req.user.id }, // Middleware se milne wali ID
      { 
        rollNo, 
        branch, 
        cgpa, 
        skills: skillsArray, 
        aiScore, 
        aiFeedback,
        resumeUrl // Cloudinary URL save ho raha hai
      },
      { new: true, upsert: true }
    );

    res.json({ 
      msg: "Profile and Resume stored successfully! ✅", 
      profile 
    });

  } catch (err) {
    console.error("Database Update Error:", err.message);
    res.status(500).send("Server Error: Profile update failed");
  }
};
exports.getStudentProfile = async (req, res) => {
  try {
    const profile = await Student.findOne({ user: req.user.id });
    if (!profile) return res.status(404).json({ msg: "Profile not found" });
    res.json(profile);
  } catch (err) {
    res.status(500).send('Server Error');
  }
};
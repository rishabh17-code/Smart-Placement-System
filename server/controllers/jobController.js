const Job = require('../models/Job');

// 1. New Job Post karna
exports.postJob = async (req, res) => {
  try {
    // Debugging: Check karein frontend se kya data aa raha hai
    console.log("Incoming Request Body:", req.body);

    // SECURITY: Role check
    if (!req.user || req.user.role.toLowerCase() !== 'company') {
      return res.status(403).json({ msg: "Access Denied: Only companies can post jobs" });
    }

    const { companyName, title, description, requirements, salary, location } = req.body;

    // VALIDATION: Backend level par check taaki server crash na ho
    if (!companyName || !title || !description) {
      return res.status(400).json({ msg: "Please provide Company Name, Title, and Description." });
    }

    // REQUIREMENTS LOGIC: String ho ya Array, dono ko handle karega
    let finalRequirements = [];
    if (Array.isArray(requirements)) {
      finalRequirements = requirements;
    } else if (typeof requirements === 'string' && requirements.trim() !== "") {
      finalRequirements = requirements.split(',').map(s => s.trim());
    }

    const newJob = new Job({
      company: req.user.id, // Recruiter ki ID
      companyName: companyName.trim(),
      title: title.trim(),
      description: description.trim(),
      requirements: finalRequirements, 
      salary: salary || "Competitive",
      location: location || "Remote",
      postedAt: new Date() // Ensure karein sorting ke liye date ho
    });

    const job = await newJob.save();
    console.log("Job saved successfully ✅");
    res.status(201).json({ msg: "Job posted successfully! 🚀", job });

  } catch (err) {
    console.error("Job Post Error Detailed:", err);
    res.status(500).json({ msg: "Server Error during posting", error: err.message });
  }
};

// 2. Saari Jobs fetch karna (Public + Safe)
exports.getAllJobs = async (req, res) => {
  try {
     
    const jobs = await Job.find().sort({ _id: -1 }); 
    
    if (!jobs) {
      return res.status(200).json([]);
    }

    res.status(200).json(jobs);
  } catch (err) {
    console.error("Fetch Jobs Error Detail:", err);
    res.status(500).json({ msg: "Internal Server Error while fetching jobs", error: err.message });
  }
};

// 3. Job Delete karna (Secure)
exports.deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ msg: "Job not found" });
    }

    // Security: Check karein ki wahi company delete kar rahi hai jisne post kiya tha
    if (job.company.toString() !== req.user.id) {
      return res.status(401).json({ msg: "Not authorized to delete this job" });
    }

    await Job.findByIdAndDelete(req.params.id);
    res.json({ msg: "Job removed successfully ✅" });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: "Delete failed", error: err.message });
  }
};
const User = require("../models/User");
const Job = require("../models/Job");
const Application = require("../models/Application");

// @desc    Get recruiter's company profile
// @route   GET /api/recruiter/profile
exports.getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    res.json({ profile: user });
  } catch (error) {
    next(error);
  }
};

// @desc    Update recruiter's company profile
// @route   PUT /api/recruiter/profile
exports.updateProfile = async (req, res, next) => {
  try {
    const allowedFields = [
      "companyName", "companyLogo", "companyDescription",
      "companyWebsite", "phone", "bio", "name",
    ];

    const updates = {};
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    });

    const user = await User.findByIdAndUpdate(req.user._id, updates, {
      new: true,
      runValidators: true,
    });

    res.json({ profile: user });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a job posting
// @route   POST /api/recruiter/jobs
exports.createJob = async (req, res, next) => {
  try {
    const { title, description, salary, location, company, type, experienceLevel, skills } = req.body;

    const job = await Job.create({
      title,
      description,
      salary,
      location,
      company: company || req.user.companyName,
      type,
      experienceLevel,
      skills: skills ? (Array.isArray(skills) ? skills : skills.split(",").map((s) => s.trim())) : [],
      createdBy: req.user._id,
    });

    res.status(201).json({ job });
  } catch (error) {
    next(error);
  }
};

// @desc    Get recruiter's own jobs
// @route   GET /api/recruiter/jobs
exports.getMyJobs = async (req, res, next) => {
  try {
    const jobs = await Job.find({ createdBy: req.user._id }).sort({ createdAt: -1 });
    res.json({ jobs });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a job posting
// @route   PUT /api/recruiter/jobs/:id
exports.updateJob = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });

    if (job.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to update this job" });
    }

    const updated = await Job.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.json({ job: updated });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a job posting
// @route   DELETE /api/recruiter/jobs/:id
exports.deleteJob = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });

    if (job.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to delete this job" });
    }

    await Job.findByIdAndDelete(req.params.id);
    res.json({ message: "Job deleted successfully" });
  } catch (error) {
    next(error);
  }
};

// @desc    Get applicants for a specific job
// @route   GET /api/recruiter/jobs/:id/applicants
exports.getApplicants = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });

    if (job.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const applications = await Application.find({ jobId: req.params.id })
      .populate("userId", "name email phone skills resumePath profilePicture")
      .sort({ appliedAt: -1 });

    res.json({ applications });
  } catch (error) {
    next(error);
  }
};

// @desc    Update application status (accept/reject)
// @route   PUT /api/recruiter/applications/:id/status
exports.updateApplicationStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!["pending", "reviewed", "accepted", "rejected"].includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    const application = await Application.findById(req.params.id).populate("jobId");
    if (!application) return res.status(404).json({ message: "Application not found" });

    if (application.jobId.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    application.status = status;
    await application.save();

    res.json({ application });
  } catch (error) {
    next(error);
  }
};

// @desc    Get recruiter dashboard stats
// @route   GET /api/recruiter/stats
exports.getStats = async (req, res, next) => {
  try {
    const totalJobs = await Job.countDocuments({ createdBy: req.user._id });
    const activeJobs = await Job.countDocuments({ createdBy: req.user._id, isActive: true });

    const jobIds = await Job.find({ createdBy: req.user._id }).select("_id");
    const ids = jobIds.map((j) => j._id);

    const totalApplications = await Application.countDocuments({ jobId: { $in: ids } });
    const pendingApplications = await Application.countDocuments({ jobId: { $in: ids }, status: "pending" });

    res.json({
      stats: { totalJobs, activeJobs, totalApplications, pendingApplications },
    });
  } catch (error) {
    next(error);
  }
};

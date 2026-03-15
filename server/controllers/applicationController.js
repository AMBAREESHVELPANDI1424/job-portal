const Application = require("../models/Application");
const Job = require("../models/Job");

// @desc    Apply for a job
// @route   POST /api/applications/:jobId/apply
exports.applyForJob = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job || !job.isActive) {
      return res.status(404).json({ message: "Job not found or no longer active" });
    }

    // Check if already applied
    const existing = await Application.findOne({
      userId: req.user._id,
      jobId: req.params.jobId,
    });
    if (existing) {
      return res.status(400).json({ message: "You have already applied for this job" });
    }

    const applicationData = {
      userId: req.user._id,
      jobId: req.params.jobId,
      coverLetter: req.body.coverLetter || "",
    };

    // If resume was uploaded with this request
    if (req.file) {
      applicationData.resumePath = `/uploads/resumes/${req.file.filename}`;
    } else if (req.user.resumePath) {
      // Use profile resume
      applicationData.resumePath = req.user.resumePath;
    }

    const application = await Application.create(applicationData);

    res.status(201).json({ application });
  } catch (error) {
    next(error);
  }
};

// @desc    Get my applications
// @route   GET /api/applications/my
exports.getMyApplications = async (req, res, next) => {
  try {
    const applications = await Application.find({ userId: req.user._id })
      .populate("jobId", "title company location salary type")
      .sort({ appliedAt: -1 });

    res.json({ applications });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single application
// @route   GET /api/applications/:id
exports.getApplicationById = async (req, res, next) => {
  try {
    const application = await Application.findById(req.params.id)
      .populate("jobId", "title company location salary type description")
      .populate("userId", "name email");

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    if (application.userId._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    res.json({ application });
  } catch (error) {
    next(error);
  }
};

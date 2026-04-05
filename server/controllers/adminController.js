const User = require("../models/User");
const Job = require("../models/Job");
const Application = require("../models/Application");
const Notification = require("../models/Notification");

// @desc    Get all users
// @route   GET /api/admin/users
exports.getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find({ role: "user" }).sort({ createdAt: -1 });
    res.json({ users });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all recruiters
// @route   GET /api/admin/recruiters
exports.getRecruiters = async (req, res, next) => {
  try {
    const recruiters = await User.find({ role: "recruiter" }).sort({ createdAt: -1 });
    res.json({ recruiters });
  } catch (error) {
    next(error);
  }
};

// @desc    Get pending recruiters
// @route   GET /api/admin/recruiters/pending
exports.getPendingRecruiters = async (req, res, next) => {
  try {
    const recruiters = await User.find({ role: "recruiter", status: "pending" }).sort({ createdAt: -1 });
    res.json({ recruiters });
  } catch (error) {
    next(error);
  }
};

// @desc    Approve recruiter
// @route   PUT /api/admin/recruiters/:id/approve
exports.approveRecruiter = async (req, res, next) => {
  try {
    const recruiter = await User.findById(req.params.id);
    if (!recruiter || recruiter.role !== "recruiter") {
      return res.status(404).json({ message: "Recruiter not found" });
    }

    recruiter.status = "approved";
    await recruiter.save();

    res.json({ message: "Recruiter approved successfully", recruiter });
  } catch (error) {
    next(error);
  }
};

// @desc    Reject recruiter
// @route   PUT /api/admin/recruiters/:id/reject
exports.rejectRecruiter = async (req, res, next) => {
  try {
    const recruiter = await User.findById(req.params.id);
    if (!recruiter || recruiter.role !== "recruiter") {
      return res.status(404).json({ message: "Recruiter not found" });
    }

    recruiter.status = "rejected";
    await recruiter.save();

    res.json({ message: "Recruiter rejected", recruiter });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete / block user
// @route   DELETE /api/admin/users/:id
exports.deleteUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User removed successfully" });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all jobs (admin view)
// @route   GET /api/admin/jobs
exports.getAllJobs = async (req, res, next) => {
  try {
    const jobs = await Job.find()
      .populate("createdBy", "name email companyName")
      .sort({ createdAt: -1 });
    res.json({ jobs });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all applications (admin view)
// @route   GET /api/admin/applications
exports.getAllApplications = async (req, res, next) => {
  try {
    const applications = await Application.find()
      .populate("userId", "name email")
      .populate("jobId", "title company")
      .sort({ appliedAt: -1 });
    res.json({ applications });
  } catch (error) {
    next(error);
  }
};

// @desc    Get platform statistics
// @route   GET /api/admin/stats
exports.getStats = async (req, res, next) => {
  try {
    const totalUsers = await User.countDocuments({ role: "user" });
    const totalRecruiters = await User.countDocuments({ role: "recruiter" });
    const pendingRecruiters = await User.countDocuments({ role: "recruiter", status: "pending" });
    const totalJobs = await Job.countDocuments();
    const activeJobs = await Job.countDocuments({ isActive: true });
    const totalApplications = await Application.countDocuments();

    res.json({
      stats: {
        totalUsers,
        totalRecruiters,
        pendingRecruiters,
        totalJobs,
        activeJobs,
        totalApplications,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Send system notification to users by role
// @route   POST /api/admin/notifications
exports.sendNotification = async (req, res, next) => {
  try {
    const { title, message, targetRole } = req.body;

    if (!message) {
      return res.status(400).json({ message: "Notification message is required" });
    }

    // Build user query — target specific role or all non-admin users
    const query = targetRole ? { role: targetRole } : { role: { $in: ["user", "recruiter"] } };
    const users = await User.find(query).select("_id");

    if (users.length === 0) {
      return res.status(404).json({ message: "No users found for the specified role" });
    }

    const notifications = users.map((u) => ({
      userId: u._id,
      message: title ? `${title}: ${message}` : message,
      type: "general",
    }));

    await Notification.insertMany(notifications);

    res.json({
      message: `Notification sent to ${users.length} user(s) successfully`,
      count: users.length,
    });
  } catch (error) {
    next(error);
  }
};

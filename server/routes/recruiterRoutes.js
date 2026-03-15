const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const roleGuard = require("../middleware/roleGuard");
const {
  getProfile,
  updateProfile,
  createJob,
  getMyJobs,
  updateJob,
  deleteJob,
  getApplicants,
  updateApplicationStatus,
  getStats,
} = require("../controllers/recruiterController");

router.use(auth, roleGuard("recruiter"));

router.get("/profile", getProfile);
router.put("/profile", updateProfile);
router.post("/jobs", createJob);
router.get("/jobs", getMyJobs);
router.put("/jobs/:id", updateJob);
router.delete("/jobs/:id", deleteJob);
router.get("/jobs/:id/applicants", getApplicants);
router.put("/applications/:id/status", updateApplicationStatus);
router.get("/stats", getStats);

module.exports = router;

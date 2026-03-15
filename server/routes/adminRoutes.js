const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const roleGuard = require("../middleware/roleGuard");
const {
  getAllUsers,
  getRecruiters,
  getPendingRecruiters,
  approveRecruiter,
  rejectRecruiter,
  deleteUser,
  getAllJobs,
  getAllApplications,
  getStats,
  sendNotification,
} = require("../controllers/adminController");

router.use(auth, roleGuard("admin"));

router.get("/users", getAllUsers);
router.get("/recruiters", getRecruiters);
router.get("/recruiters/pending", getPendingRecruiters);
router.put("/recruiters/:id/approve", approveRecruiter);
router.put("/recruiters/:id/reject", rejectRecruiter);
router.delete("/users/:id", deleteUser);
router.get("/jobs", getAllJobs);
router.get("/applications", getAllApplications);
router.get("/stats", getStats);
router.post("/notifications", sendNotification);

module.exports = router;

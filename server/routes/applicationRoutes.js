const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const roleGuard = require("../middleware/roleGuard");
const { uploadResume } = require("../middleware/upload");
const {
  applyForJob,
  getMyApplications,
  getApplicationById,
} = require("../controllers/applicationController");

router.use(auth, roleGuard("user"));

router.post("/:jobId/apply", uploadResume.single("resume"), applyForJob);
router.get("/my", getMyApplications);
router.get("/:id", getApplicationById);

module.exports = router;

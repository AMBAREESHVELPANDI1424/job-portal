const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const roleGuard = require("../middleware/roleGuard");
const { uploadLogo, uploadResume, uploadProfilePicture } = require("../middleware/upload");
const { uploadLogo: uploadLogoCtrl, uploadResumeFile, uploadProfilePicture: uploadProfilePicCtrl } = require("../controllers/uploadController");

router.post("/logo", auth, roleGuard("recruiter"), uploadLogo.single("logo"), uploadLogoCtrl);
router.post("/resume", auth, roleGuard("user"), uploadResume.single("resume"), uploadResumeFile);
router.post("/profile-picture", auth, uploadProfilePicture.single("profilePicture"), uploadProfilePicCtrl);

module.exports = router;

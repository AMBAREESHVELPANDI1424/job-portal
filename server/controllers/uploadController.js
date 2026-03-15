// @desc    Upload company logo
// @route   POST /api/upload/logo
exports.uploadLogo = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Please upload an image file" });
    }
    const filePath = `/uploads/logos/${req.file.filename}`;
    res.json({ filePath, message: "Logo uploaded successfully" });
  } catch (error) {
    next(error);
  }
};

// @desc    Upload resume
// @route   POST /api/upload/resume
exports.uploadResumeFile = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Please upload a PDF file" });
    }
    const filePath = `/uploads/resumes/${req.file.filename}`;
    res.json({ filePath, message: "Resume uploaded successfully" });
  } catch (error) {
    next(error);
  }
};

// @desc    Upload profile picture
// @route   POST /api/upload/profile-picture
exports.uploadProfilePicture = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Please upload an image file" });
    }
    const filePath = `/uploads/profile-pictures/${req.file.filename}`;
    res.json({ filePath, message: "Profile picture uploaded successfully" });
  } catch (error) {
    next(error);
  }
};

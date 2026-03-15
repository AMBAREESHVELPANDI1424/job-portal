const roleGuard = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: "Not authorized" });
    }

    if (!roles.includes(req.user.role)) {
      return res
        .status(403)
        .json({ message: "Access denied. Insufficient permissions." });
    }

    // Block unapproved recruiters
    if (req.user.role === "recruiter" && req.user.status !== "approved") {
      return res
        .status(403)
        .json({ message: "Your recruiter account is pending admin approval." });
    }

    next();
  };
};

module.exports = roleGuard;

const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  message: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    enum: ["shortlisted", "selected", "rejected", "new_job", "general"],
    default: "general",
  },
  isRead: {
    type: Boolean,
    default: false,
  },
  relatedJob: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Job",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Notification", notificationSchema);

const mongoose = require("mongoose");

const FeedbackSchema = new mongoose.Schema(
  {
    rating: { type: Number, required: true, min: 1, max: 5, index: true },
    comment: { type: String, default: "", maxlength: 1500 },
    serviceId: { type: mongoose.Schema.Types.ObjectId, ref: "Service", required: true, index: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    category: { type: String, default: "general", index: true },
  },
  { timestamps: true }
);

FeedbackSchema.index({ serviceId: 1, userId: 1 }, { unique: false });

module.exports = mongoose.model("Feedback", FeedbackSchema);


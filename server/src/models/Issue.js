const mongoose = require("mongoose");

const IssueSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    description: { type: String, default: "", maxlength: 4000 },
    status: { type: String, enum: ["pending", "in_progress", "resolved"], default: "pending", index: true },
    serviceType: {
      type: String,
      enum: ["roads", "water", "electricity", "drainage", "transport", "other"],
      default: "other",
      index: true,
    },
    category: { type: String, default: "general", index: true },
    image: {
      url: { type: String, default: "" },
      publicId: { type: String, default: "" },
    },
    location: {
      address: { type: String, default: "", trim: true, maxlength: 300 },
      point: {
        type: { type: String, enum: ["Point"], default: "Point" },
        coordinates: { type: [Number], default: [0, 0] }, // [lng, lat]
      },
    },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    resolvedAt: { type: Date, default: null },
    history: [
      {
        at: { type: Date, default: Date.now },
        by: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        action: { type: String, required: true, maxlength: 120 },
        note: { type: String, default: "", maxlength: 500 },
        status: { type: String, enum: ["pending", "in_progress", "resolved"] },
      },
    ],
  },
  { timestamps: true }
);

IssueSchema.index({ "location.point": "2dsphere" });

module.exports = mongoose.model("Issue", IssueSchema);


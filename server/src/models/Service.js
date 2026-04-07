const mongoose = require("mongoose");

const ServiceSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["hospital", "transport", "water", "electricity", "amenity"],
      required: true,
      index: true,
    },
    name: { type: String, required: true, trim: true, maxlength: 140 },
    details: { type: String, default: "", maxlength: 4000 },
    contact: { type: String, default: "", trim: true, maxlength: 200 },
    location: {
      address: { type: String, default: "", trim: true, maxlength: 300 },
      lat: { type: Number, default: null },
      lng: { type: Number, default: null },
    },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Service", ServiceSchema);


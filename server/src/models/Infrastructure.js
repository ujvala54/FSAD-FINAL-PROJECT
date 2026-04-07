const mongoose = require("mongoose");

const InfrastructureSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ["roads", "drainage", "street_lights"], required: true, index: true },
    name: { type: String, required: true, trim: true, maxlength: 140 },
    details: { type: String, default: "", maxlength: 4000 },
    condition: { type: String, enum: ["good", "fair", "poor"], default: "good", index: true },
    location: {
      address: { type: String, default: "", trim: true, maxlength: 300 },
      lat: { type: Number, default: null },
      lng: { type: Number, default: null },
    },
    lastInspectedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Infrastructure", InfrastructureSchema);


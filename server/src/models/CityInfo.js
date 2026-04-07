const mongoose = require("mongoose");

const CityInfoSchema = new mongoose.Schema(
  {
    cityName: { type: String, required: true, trim: true, maxlength: 120 },
    tagline: { type: String, default: "", trim: true, maxlength: 140 },
    about: { type: String, default: "", maxlength: 4000 },
    population: { type: Number, default: 0, min: 0 },
    areaSqKm: { type: Number, default: 0, min: 0 },
    helplines: [
      {
        label: { type: String, required: true, trim: true, maxlength: 50 },
        number: { type: String, required: true, trim: true, maxlength: 30 },
      },
    ],
    website: { type: String, default: "", trim: true, maxlength: 200 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("CityInfo", CityInfoSchema);


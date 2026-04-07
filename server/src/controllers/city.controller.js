const { validationResult } = require("express-validator");
const CityInfo = require("../models/CityInfo");

async function getCityInfo(req, res) {
  const city = await CityInfo.findOne().sort({ createdAt: -1 });
  return res.json({ city });
}

async function upsertCityInfo(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ message: "Validation error", errors: errors.array() });

  const payload = req.body;
  const existing = await CityInfo.findOne().sort({ createdAt: -1 });
  const city = await CityInfo.findOneAndUpdate(
    { _id: existing?._id || undefined },
    { $set: payload },
    { new: true, upsert: true, setDefaultsOnInsert: true }
  );
  return res.json({ city });
}

module.exports = { getCityInfo, upsertCityInfo };


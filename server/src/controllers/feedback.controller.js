const { validationResult } = require("express-validator");
const Feedback = require("../models/Feedback");
const Service = require("../models/Service");
const { categorizeText } = require("../utils/aiCategorize");

async function listFeedback(req, res) {
  const { serviceId, page = 1, limit = 20 } = req.query;
  const filter = {};
  if (serviceId) filter.serviceId = serviceId;

  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Feedback.find(filter).populate("userId", "name").populate("serviceId", "name type").sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
    Feedback.countDocuments(filter),
  ]);

  res.json({ items, total, page: Number(page), limit: Number(limit) });
}

async function createFeedback(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ message: "Validation error", errors: errors.array() });

  const { rating, comment, serviceId } = req.body;
  const service = await Service.findById(serviceId);
  if (!service) return res.status(404).json({ message: "Service not found" });

  const category = categorizeText(comment);
  const item = await Feedback.create({ rating, comment, serviceId, userId: req.user._id, category });
  return res.status(201).json({ item });
}

module.exports = { listFeedback, createFeedback };


const { validationResult } = require("express-validator");
const Service = require("../models/Service");

async function listServices(req, res) {
  const { q, type, isActive, page = 1, limit = 20 } = req.query;

  const filter = {};
  if (type) filter.type = type;
  if (typeof isActive !== "undefined") filter.isActive = isActive === "true";
  if (q) {
    filter.$or = [{ name: { $regex: q, $options: "i" } }, { details: { $regex: q, $options: "i" } }];
  }

  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Service.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
    Service.countDocuments(filter),
  ]);

  res.json({ items, total, page: Number(page), limit: Number(limit) });
}

async function getService(req, res) {
  const item = await Service.findById(req.params.id);
  if (!item) return res.status(404).json({ message: "Service not found" });
  return res.json({ item });
}

async function createService(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ message: "Validation error", errors: errors.array() });
  const item = await Service.create(req.body);
  return res.status(201).json({ item });
}

async function updateService(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ message: "Validation error", errors: errors.array() });
  const item = await Service.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true });
  if (!item) return res.status(404).json({ message: "Service not found" });
  return res.json({ item });
}

async function deleteService(req, res) {
  const item = await Service.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ message: "Service not found" });
  return res.json({ ok: true });
}

module.exports = { listServices, getService, createService, updateService, deleteService };


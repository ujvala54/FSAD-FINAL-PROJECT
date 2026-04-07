const { validationResult } = require("express-validator");
const Infrastructure = require("../models/Infrastructure");

async function listInfrastructure(req, res) {
  const { q, type, condition, page = 1, limit = 20 } = req.query;
  const filter = {};
  if (type) filter.type = type;
  if (condition) filter.condition = condition;
  if (q) {
    filter.$or = [{ name: { $regex: q, $options: "i" } }, { details: { $regex: q, $options: "i" } }];
  }
  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Infrastructure.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
    Infrastructure.countDocuments(filter),
  ]);
  res.json({ items, total, page: Number(page), limit: Number(limit) });
}

async function getInfrastructure(req, res) {
  const item = await Infrastructure.findById(req.params.id);
  if (!item) return res.status(404).json({ message: "Infrastructure not found" });
  return res.json({ item });
}

async function createInfrastructure(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ message: "Validation error", errors: errors.array() });
  const item = await Infrastructure.create(req.body);
  return res.status(201).json({ item });
}

async function updateInfrastructure(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ message: "Validation error", errors: errors.array() });
  const item = await Infrastructure.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true });
  if (!item) return res.status(404).json({ message: "Infrastructure not found" });
  return res.json({ item });
}

async function deleteInfrastructure(req, res) {
  const item = await Infrastructure.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ message: "Infrastructure not found" });
  return res.json({ ok: true });
}

module.exports = {
  listInfrastructure,
  getInfrastructure,
  createInfrastructure,
  updateInfrastructure,
  deleteInfrastructure,
};


const { validationResult } = require("express-validator");
const Issue = require("../models/Issue");
const User = require("../models/User");
const { uploadImage, deleteImage } = require("../utils/uploader");
const { categorizeText } = require("../utils/aiCategorize");
const { getIO } = require("../socket");
const { sendMail } = require("../utils/mailer");

function normalizePoint(lat, lng) {
  const la = Number(lat);
  const ln = Number(lng);
  if (Number.isFinite(la) && Number.isFinite(ln)) return { type: "Point", coordinates: [ln, la] };
  return { type: "Point", coordinates: [0, 0] };
}

async function listIssues(req, res) {
  const { status, serviceType, category, q, mine, page = 1, limit = 20, lat, lng, radiusKm } = req.query;

  const filter = {};
  if (req.user.role !== "admin") filter.userId = req.user._id;
  else if (mine === "true") filter.userId = req.user._id;
  if (status) filter.status = status;
  if (serviceType) filter.serviceType = serviceType;
  if (category) filter.category = category;
  if (q) {
    filter.$or = [{ title: { $regex: q, $options: "i" } }, { description: { $regex: q, $options: "i" } }];
  }

  if (lat && lng && radiusKm) {
    filter["location.point"] = {
      $near: {
        $geometry: { type: "Point", coordinates: [Number(lng), Number(lat)] },
        $maxDistance: Number(radiusKm) * 1000,
      },
    };
  }

  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Issue.find(filter)
      .populate("userId", "name email role")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit)),
    Issue.countDocuments(filter),
  ]);

  return res.json({ items, total, page: Number(page), limit: Number(limit) });
}

async function getIssue(req, res) {
  const item = await Issue.findById(req.params.id).populate("userId", "name email role");
  if (!item) return res.status(404).json({ message: "Issue not found" });

  const isOwner = String(item.userId?._id || item.userId) === String(req.user._id);
  if (!isOwner && req.user.role !== "admin") return res.status(403).json({ message: "Forbidden" });

  return res.json({ item });
}

async function createIssue(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ message: "Validation error", errors: errors.array() });

  const { title, description, serviceType, address, lat, lng } = req.body;

  const image = await uploadImage(req.file);
  const category = categorizeText(`${title} ${description}`);

  const item = await Issue.create({
    title,
    description,
    serviceType,
    category,
    image,
    location: { address: address || "", point: normalizePoint(lat, lng) },
    userId: req.user._id,
    history: [{ by: req.user._id, action: "created", note: "Issue reported", status: "pending" }],
  });

  const io = getIO();
  io?.emit("issue:created", { issueId: item._id, status: item.status });

  return res.status(201).json({ item });
}

async function updateIssueStatus(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ message: "Validation error", errors: errors.array() });

  const { status, note } = req.body;
  const item = await Issue.findById(req.params.id);
  if (!item) return res.status(404).json({ message: "Issue not found" });

  const prev = item.status;
  item.status = status;
  if (status === "resolved" && !item.resolvedAt) item.resolvedAt = new Date();
  item.history.push({ by: req.user._id, action: "status_changed", note: note || "", status });
  await item.save();

  const io = getIO();
  io?.emit("issue:updated", { issueId: item._id, status: item.status, prevStatus: prev });
  io?.to(`user:${item.userId}`).emit("issue:updated", { issueId: item._id, status: item.status, prevStatus: prev });

  const owner = await User.findById(item.userId);
  if (owner?.email) {
    await sendMail({
      to: owner.email,
      subject: `Issue status updated: ${item.title}`,
      html: `<p>Your issue "<b>${item.title}</b>" status changed from <b>${prev}</b> to <b>${item.status}</b>.</p><p>${note || ""}</p>`,
    });
  }

  return res.json({ item });
}

async function deleteIssue(req, res) {
  const item = await Issue.findById(req.params.id);
  if (!item) return res.status(404).json({ message: "Issue not found" });

  const isOwner = String(item.userId) === String(req.user._id);
  if (!isOwner && req.user.role !== "admin") return res.status(403).json({ message: "Forbidden" });

  await deleteImage(item.image?.publicId);
  await item.deleteOne();

  const io = getIO();
  io?.emit("issue:deleted", { issueId: req.params.id });

  return res.json({ ok: true });
}

module.exports = { listIssues, getIssue, createIssue, updateIssueStatus, deleteIssue };


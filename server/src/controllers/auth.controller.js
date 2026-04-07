const { validationResult } = require("express-validator");
const User = require("../models/User");
const { signToken } = require("../utils/jwt");

function pickUserSafe(user) {
  return { id: user._id, name: user.name, email: user.email, role: user.role, createdAt: user.createdAt };
}

async function signup(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ message: "Validation error", errors: errors.array() });

  const { name, email, password, role, adminCode } = req.body;

  const existing = await User.findOne({ email });
  if (existing) return res.status(409).json({ message: "Email already in use" });

  let finalRole = "user";
  if (role === "admin") {
    if (!process.env.ADMIN_INVITE_CODE || adminCode !== process.env.ADMIN_INVITE_CODE) {
      return res.status(403).json({ message: "Invalid admin invite code" });
    }
    finalRole = "admin";
  }

  const user = await User.create({ name, email, password, role: finalRole });
  const token = signToken({ id: user._id, role: user.role });

  return res.status(201).json({ token, user: pickUserSafe(user) });
}

async function login(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ message: "Validation error", errors: errors.array() });

  const { email, password } = req.body;
  const user = await User.findOne({ email }).select("+password");
  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  const ok = await user.comparePassword(password);
  if (!ok) return res.status(401).json({ message: "Invalid credentials" });

  const token = signToken({ id: user._id, role: user.role });
  return res.json({ token, user: pickUserSafe(user) });
}

async function me(req, res) {
  return res.json({ user: pickUserSafe(req.user) });
}

module.exports = { signup, login, me };


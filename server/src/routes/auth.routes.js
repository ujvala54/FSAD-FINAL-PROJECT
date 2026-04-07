const router = require("express").Router();
const { body } = require("express-validator");
const { signup, login, me } = require("../controllers/auth.controller");
const { requireAuth } = require("../middleware/auth");

router.post(
  "/signup",
  [
    body("name").isString().isLength({ min: 2, max: 80 }),
    body("email").isEmail().normalizeEmail(),
    body("password").isString().isLength({ min: 6, max: 100 }),
    body("role").optional().isIn(["admin", "user"]),
    body("adminCode").optional().isString().isLength({ min: 1, max: 100 }),
  ],
  signup
);

router.post("/login", [body("email").isEmail().normalizeEmail(), body("password").isString()], login);

router.get("/me", requireAuth, me);

module.exports = router;


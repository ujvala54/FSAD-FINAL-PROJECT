const router = require("express").Router();
const { requireAuth, requireRole } = require("../middleware/auth");
const { dashboard } = require("../controllers/analytics.controller");

router.get("/dashboard", requireAuth, requireRole("admin"), dashboard);

module.exports = router;


const router = require("express").Router();
const multer = require("multer");
const { body, query } = require("express-validator");
const { requireAuth, requireRole } = require("../middleware/auth");
const { listIssues, getIssue, createIssue, updateIssueStatus, deleteIssue } = require("../controllers/issue.controller");

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

router.get(
  "/",
  requireAuth,
  [
    query("status").optional().isIn(["pending", "in_progress", "resolved"]),
    query("serviceType").optional().isString(),
    query("mine").optional().isBoolean().toBoolean(),
    query("page").optional().isInt({ min: 1 }),
    query("limit").optional().isInt({ min: 1, max: 100 }),
  ],
  listIssues
);

router.get("/:id", requireAuth, getIssue);

router.post(
  "/",
  requireAuth,
  upload.single("image"),
  [
    body("title").isString().isLength({ min: 3, max: 160 }),
    body("description").optional().isString().isLength({ max: 4000 }),
    body("serviceType").optional().isIn(["roads", "water", "electricity", "drainage", "transport", "other"]),
    body("address").optional().isString().isLength({ max: 300 }),
    body("lat").optional().isFloat({ min: -90, max: 90 }),
    body("lng").optional().isFloat({ min: -180, max: 180 }),
  ],
  createIssue
);

router.put(
  "/:id/status",
  requireAuth,
  requireRole("admin"),
  [body("status").isIn(["pending", "in_progress", "resolved"]), body("note").optional().isString().isLength({ max: 500 })],
  updateIssueStatus
);

router.delete("/:id", requireAuth, deleteIssue);

module.exports = router;


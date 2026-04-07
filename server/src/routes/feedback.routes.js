const router = require("express").Router();
const { body, query } = require("express-validator");
const { requireAuth } = require("../middleware/auth");
const { listFeedback, createFeedback } = require("../controllers/feedback.controller");

router.get("/", [query("serviceId").optional().isString()], listFeedback);

router.post(
  "/",
  requireAuth,
  [
    body("serviceId").isString(),
    body("rating").isInt({ min: 1, max: 5 }),
    body("comment").optional().isString().isLength({ max: 1500 }),
  ],
  createFeedback
);

module.exports = router;


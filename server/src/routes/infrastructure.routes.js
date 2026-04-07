const router = require("express").Router();
const { body } = require("express-validator");
const { requireAuth, requireRole } = require("../middleware/auth");
const {
  listInfrastructure,
  getInfrastructure,
  createInfrastructure,
  updateInfrastructure,
  deleteInfrastructure,
} = require("../controllers/infrastructure.controller");

router.get("/", listInfrastructure);
router.get("/:id", getInfrastructure);

router.post(
  "/",
  requireAuth,
  requireRole("admin"),
  [
    body("type").isIn(["roads", "drainage", "street_lights"]),
    body("name").isString().isLength({ min: 2, max: 140 }),
    body("details").optional().isString().isLength({ max: 4000 }),
    body("condition").optional().isIn(["good", "fair", "poor"]),
    body("location.address").optional().isString().isLength({ max: 300 }),
    body("location.lat").optional().isFloat({ min: -90, max: 90 }),
    body("location.lng").optional().isFloat({ min: -180, max: 180 }),
    body("lastInspectedAt").optional().isISO8601(),
  ],
  createInfrastructure
);

router.put(
  "/:id",
  requireAuth,
  requireRole("admin"),
  [
    body("type").optional().isIn(["roads", "drainage", "street_lights"]),
    body("name").optional().isString().isLength({ min: 2, max: 140 }),
    body("details").optional().isString().isLength({ max: 4000 }),
    body("condition").optional().isIn(["good", "fair", "poor"]),
    body("location.address").optional().isString().isLength({ max: 300 }),
    body("location.lat").optional().isFloat({ min: -90, max: 90 }),
    body("location.lng").optional().isFloat({ min: -180, max: 180 }),
    body("lastInspectedAt").optional().isISO8601(),
  ],
  updateInfrastructure
);

router.delete("/:id", requireAuth, requireRole("admin"), deleteInfrastructure);

module.exports = router;


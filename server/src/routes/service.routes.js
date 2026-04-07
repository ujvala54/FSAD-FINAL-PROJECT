const router = require("express").Router();
const { body } = require("express-validator");
const { requireAuth, requireRole } = require("../middleware/auth");
const {
  listServices,
  getService,
  createService,
  updateService,
  deleteService,
} = require("../controllers/service.controller");

router.get("/", listServices);
router.get("/:id", getService);

router.post(
  "/",
  requireAuth,
  requireRole("admin"),
  [
    body("type").isIn(["hospital", "transport", "water", "electricity", "amenity"]),
    body("name").isString().isLength({ min: 2, max: 140 }),
    body("details").optional().isString().isLength({ max: 4000 }),
    body("contact").optional().isString().isLength({ max: 200 }),
    body("location.address").optional().isString().isLength({ max: 300 }),
    body("location.lat").optional().isFloat({ min: -90, max: 90 }),
    body("location.lng").optional().isFloat({ min: -180, max: 180 }),
    body("isActive").optional().isBoolean(),
  ],
  createService
);

router.put(
  "/:id",
  requireAuth,
  requireRole("admin"),
  [
    body("type").optional().isIn(["hospital", "transport", "water", "electricity", "amenity"]),
    body("name").optional().isString().isLength({ min: 2, max: 140 }),
    body("details").optional().isString().isLength({ max: 4000 }),
    body("contact").optional().isString().isLength({ max: 200 }),
    body("location.address").optional().isString().isLength({ max: 300 }),
    body("location.lat").optional().isFloat({ min: -90, max: 90 }),
    body("location.lng").optional().isFloat({ min: -180, max: 180 }),
    body("isActive").optional().isBoolean(),
  ],
  updateService
);

router.delete("/:id", requireAuth, requireRole("admin"), deleteService);

module.exports = router;


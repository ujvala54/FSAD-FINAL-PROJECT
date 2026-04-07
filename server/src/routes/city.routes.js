const router = require("express").Router();
const { body } = require("express-validator");
const { getCityInfo, upsertCityInfo } = require("../controllers/city.controller");
const { requireAuth, requireRole } = require("../middleware/auth");

router.get("/", getCityInfo);

router.put(
  "/",
  requireAuth,
  requireRole("admin"),
  [
    body("cityName").isString().isLength({ min: 2, max: 120 }),
    body("tagline").optional().isString().isLength({ max: 140 }),
    body("about").optional().isString().isLength({ max: 4000 }),
    body("population").optional().isInt({ min: 0 }),
    body("areaSqKm").optional().isFloat({ min: 0 }),
    body("website").optional().isString().isLength({ max: 200 }),
    body("helplines").optional().isArray(),
  ],
  upsertCityInfo
);

module.exports = router;


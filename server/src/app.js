const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const path = require("path");

const { notFound } = require("./middleware/notFound");
const { errorHandler } = require("./middleware/errorHandler");

const authRoutes = require("./routes/auth.routes");
const serviceRoutes = require("./routes/service.routes");
const infraRoutes = require("./routes/infrastructure.routes");
const issueRoutes = require("./routes/issue.routes");
const feedbackRoutes = require("./routes/feedback.routes");
const analyticsRoutes = require("./routes/analytics.routes");
const cityRoutes = require("./routes/city.routes");

function createApp() {
  const app = express();

  app.use(
    cors({
      origin: process.env.CORS_ORIGIN?.split(",").map((s) => s.trim()) || "*",
      credentials: true,
    })
  );
  app.use(helmet());
  app.use(express.json({ limit: "2mb" }));
  app.use(express.urlencoded({ extended: true }));
  app.use(morgan("dev"));

  // Local uploads (when Cloudinary isn't configured)
  app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

  app.get("/api/health", (req, res) => {
    res.json({ ok: true, name: "smart-city-api", time: new Date().toISOString() });
  });

  app.use("/api/auth", authRoutes);
  app.use("/api/city", cityRoutes);
  app.use("/api/services", serviceRoutes);
  app.use("/api/infrastructure", infraRoutes);
  app.use("/api/issues", issueRoutes);
  app.use("/api/feedback", feedbackRoutes);
  app.use("/api/analytics", analyticsRoutes);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}

module.exports = { createApp };


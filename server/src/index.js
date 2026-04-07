require("dotenv").config();
require("express-async-errors");

const http = require("http");
const { createApp } = require("./app");
const { connectDB } = require("./config/db");
const { initSocket } = require("./socket");

async function start() {
  const app = createApp();
  const server = http.createServer(app);

  initSocket(server);

  await connectDB(process.env.MONGO_URI);

  const port = process.env.PORT || 5000;
  server.listen(port, () => {
    // eslint-disable-next-line no-console
    console.log(`API listening on http://localhost:${port}`);
  });
}

start().catch((err) => {
  // eslint-disable-next-line no-console
  console.error("Fatal startup error:", err);
  process.exit(1);
});


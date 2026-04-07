let ioRef = null;

function initSocket(server) {
  const { Server } = require("socket.io");

  const io = new Server(server, {
    cors: {
      origin: process.env.CORS_ORIGIN?.split(",").map((s) => s.trim()) || "*",
      credentials: true,
    },
  });

  io.on("connection", (socket) => {
    socket.on("join", (room) => {
      if (room) socket.join(room);
    });
  });

  ioRef = io;
  return io;
}

function getIO() {
  return ioRef;
}

module.exports = { initSocket, getIO };


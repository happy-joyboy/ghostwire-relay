const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());

// Create the HTTP server
const server = http.createServer(app);

// Initialize Socket.io with CORS allowed for the future frontend
const io = new Server(server, {
  cors: {
    origin: "*", // ✅ Allow any device on the network to connect
    methods: ["GET", "POST"],
  },
});

// The Event Listener
io.on("connection", (socket) => {
  console.log(`User connected: ${socket.id}`);

  // Listen for an incoming message
  socket.on("send_message", (data) => {
    // Broadcast the message to everyone EXCEPT the sender
    socket.broadcast.emit("receive_message", data);

    // Log the routing for debugging
    console.log(`Message routed from ${socket.id}`);
  });

  socket.on("disconnect", () => {
    console.log(`User disconnected: ${socket.id}`);
  });
});

// Health check route for HTTP requests
app.get("/", (req, res) => {
  res.send("GhostWire Relay Server is active and routing.");
});
// Use port 3001 so it doesn't conflict with Next.js later
const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`GhostWire Relay Server running on port ${PORT}`);
});

import express from "express";
import cors from "cors";
import "dotenv/config";
import http from "http";
import { Server } from "socket.io";
import connectDB from "./config/DBconnect.js";
import userRoute from "./routes/UserRoute.js";
import messRoute from "./routes/MessRoute.js";

const PORT = process.env.PORT || 5000;

const CORS_ORIGINS = [
  "https://chateasyy.netlify.app",
  "https://datechatweb2-o.onrender.com",
  "https://date-chat-2-o-f.onrender.com",
  "http://localhost:3000",
  "http://localhost:5173",
];

const SOCKET_CORS_ORIGINS = [
  "http://localhost:4200",
  "http://localhost:3000",
  "http://localhost:5173",
];

const app = express();

// Middleware
app.use(express.json());
app.use(
  cors({
    origin: CORS_ORIGINS,
    credentials: true,
  })
);

// Database Connection
connectDB();

// Routes
app.use("/api/users", userRoute);
app.use("/api/mes", messRoute);

app.get("/", (_req, res) => {
  res.send("<h1>Chat Server Running</h1>");
});

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: SOCKET_CORS_ORIGINS,
    methods: ["GET", "POST"],
    credentials: true,
  },
  transports: ["websocket", "polling"],
});

// Global state for tracking online users
global.onlineUsers = global.onlineUsers || new Map();
const onlineUsers = global.onlineUsers;

io.on("connection", (socket) => {
  // Register user with socket ID
  socket.on("add-user", (userId) => {
    if (userId) {
      socket.userId = userId;
      onlineUsers.set(userId, socket.id);
    }
  });

  // Handle sending messages
  socket.on("send-msg", (data) => {
    if (!data) return;

    const { to, message, from } = data;
    const sendUserSocket = onlineUsers.get(to);

    if (sendUserSocket) {
      io.to(sendUserSocket).emit("msg-receive", {
        message,
        from,
        fromSelf: false,
      });
    }

    // Echo back to sender
    socket.emit("msg-receive", {
      message,
      from,
      fromSelf: true,
    });
  });

  // Handle disconnect with O(1) lookup
  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
    if (socket.userId && onlineUsers.get(socket.userId) === socket.id) {
      onlineUsers.delete(socket.userId);
    }
  });
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
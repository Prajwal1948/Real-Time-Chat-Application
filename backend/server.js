// // backend/server.js
// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";
// import http from "http";
// import { Server } from "socket.io";
// import pool from "./db.js";
// import authRoutes from "./routes/auth.js";

// dotenv.config();

// const app = express();
// app.use(cors());
// app.use(express.json());

// // Routes
// app.use("/auth", authRoutes);

// // Basic test route
// app.get("/", (req, res) => res.send("RTC Chat Backend Running ✅"));

// // Create HTTP + WebSocket server
// const server = http.createServer(app);
// const io = new Server(server, {
//   cors: { origin: "*" },
// });

// io.on("connection", (socket) => {
//   console.log("User connected:", socket.id);
//   socket.on("disconnect", () => console.log("User disconnected:", socket.id));
// });

// const PORT = process.env.PORT || 4000;
// server.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));


// backend/server.js
// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";
// import authRoutes from "./routes/auth.js";

// dotenv.config();
// const app = express();
// app.use(cors());
// app.use(express.json());

// app.use("/auth", authRoutes);

// app.get("/", (req, res) => res.send("API Running ✅"));

// app.listen(4000, () => console.log("✅ Server running on port 4000"));

// backend/server.js
import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.js";
import db from "./db.js";
import userRoutes from "./routes/users.js";


dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Register your REST routes
app.use("/auth", authRoutes);
app.use("/users", userRoutes);

// ✅ Create HTTP + WebSocket server
const server = http.createServer(app);

// ✅ Initialize Socket.IO on the same port
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173", // your frontend Vite dev URL
    methods: ["GET", "POST"],
  },
});

// ✅ Socket events
io.on("connection", (socket) => {
  console.log("✅ User connected:", socket.id);

  socket.on("join", (roomId) => {
    socket.join(roomId);
    console.log(`📦 Joined room: ${roomId}`);
  });

  socket.on("message", (msg) => {
    console.log("💬 Message:", msg);
    io.to(msg.roomId).emit("message", msg);
  });

  socket.on("disconnect", () => {
    console.log("❌ User disconnected:", socket.id);
  });
});

// ✅ Default route for testing
app.get("/", (req, res) => {
  res.send("Server is running...");
});

// ✅ Start server
const PORT = process.env.PORT || 4000;
server.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));

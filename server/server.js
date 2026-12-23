require("dotenv").config();
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const mongoose = require("./utils/db");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const problemRoutes = require("./routes/problems");
const matchRoutes = require("./routes/matches");
const { seedProblems } = require("./controllers/problemController");
const { getStats, getPublicProfile } = require("./controllers/matchController");
const socketHandler = require("./socket");
const { getJwtSecret } = require("./utils/jwtSecret");

// Fail fast in production if JWT_SECRET is missing
getJwtSecret();

const app = express();
const server = http.createServer(app);

const allowedOrigins = (process.env.CLIENT_URL || "")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

const isOriginAllowed = (origin) => {
  if (!origin) return true;
  if (allowedOrigins.includes(origin)) return true;
  if (process.env.NODE_ENV !== "production" && /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
    return true;
  }
  return false;
};

const corsOptions = {
  origin: (origin, callback) => {
    if (isOriginAllowed(origin)) {
      return callback(null, true);
    }
    return callback(new Error("Not allowed by CORS"));
  },
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true,
};

// Enable CORS for frontend connection
app.use(cors(corsOptions));

app.use(express.json());

// Socket.IO Setup
const io = new Server(server, {
  cors: {
    origin: corsOptions.origin,
    methods: ["GET", "POST"],
    credentials: true,
  },
});

// Mount Routes
app.use("/api/auth", authRoutes);
app.use("/api/problems", problemRoutes);
app.use("/api/matches", matchRoutes);
app.get("/api/stats", getStats);
app.get("/api/users/:username/public", getPublicProfile);

// Basic health check endpoint
app.get("/health", (req, res) => {
  res.json({ status: "OK", message: "Code Duel Arena API is running" });
});

// Database Connection
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/code_duel_arena";
const PORT = process.env.PORT || 5000;

mongoose
  .connect(MONGODB_URI)
  .then(async () => {
    if (mongoose.isUsingMock()) {
      console.log("Running with local JSON database fallback (development only).");
    }

    // Seed problems if empty
    await seedProblems();
    
    // Initialize Sockets
    socketHandler(io);

    server.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Database connection error:", err);
    process.exit(1);
  });

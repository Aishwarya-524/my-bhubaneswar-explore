
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const morgan = require("morgan");
const cookieParser = require("cookie-parser");

require("dotenv").config();

const connectDB = require("./config/db");
const placeRoutes = require("./routes/placeRoutes");
const foodRoutes = require("./routes/foodRoutes");
const cafeRoutes = require("./routes/cafeRoutes");
const eventRoutes = require("./routes/eventRoutes");
const transportRoutes = require("./routes/transportRoutes");
const newsRoutes = require("./routes/newsRoutes");
const adminRoutes = require("./routes/adminRoutes");

const {
  notFound,
  errorHandler,
} = require("./middleware/errorMiddleware");

const app = express();

// Security Middleware
app.use(helmet());

// CORS Middleware
app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Request Logging Middleware
app.use(morgan("dev"));

// Body Parsing Middleware
app.use(express.json());

// Cookie Parsing Middleware
app.use(cookieParser());

// Rate Limiting Middleware
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Maximum 100 requests per IP
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Please try again later.",
  },
});

// Apply general rate limiting to API routes
app.use("/api", apiLimiter);

// Strict rate limiting for admin login
const adminLoginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // Maximum 5 login attempts per IP
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many login attempts. Please try again after 15 minutes.",
  },
});

// Welcome API
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to ExploreBBSR Backend API!",
  });
});

// Place API routes
app.use("/api/places", placeRoutes);
app.use("/api/food", foodRoutes);
app.use("/api/cafes", cafeRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/transport", transportRoutes);
app.use("/api/news", newsRoutes);
app.use("/api/admin/login", adminLoginLimiter);
app.use("/api/admin", adminRoutes);

// Error handling middleware
app.use(notFound);
app.use(errorHandler);

// Server port
const PORT = process.env.PORT || 5000;

// Connect database and start server
const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`ExploreBBSR Backend running on port ${PORT}`);
  });
};

startServer();

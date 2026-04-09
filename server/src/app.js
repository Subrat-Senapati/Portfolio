const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { rateLimit } = require("express-rate-limit");
const emailRoutes = require("./routes/emailRoutes");

dotenv.config();

const app = express();

const clientOrigin = process.env.CLIENT_ORIGIN || "http://localhost:5173";

app.use(
  cors({
    origin: clientOrigin,
    methods: ["POST", "GET", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
  })
);

app.use(express.json({ limit: "10kb" }));

const sendEmailLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: "Too many requests. Please try again in 15 minutes.",
  },
});

app.get("/health", (_req, res) => {
  res.status(200).json({ success: true, message: "Server is healthy." });
});

app.use("/send-email", sendEmailLimiter, emailRoutes);

app.use((err, _req, res, _next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({
    success: false,
    error: "Internal server error. Please try again later.",
  });
});

app.use((_req, res) => {
  res.status(404).json({
    success: false,
    error: "Route not found.",
  });
});

module.exports = app;


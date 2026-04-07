const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

// Load environment variables - THIS MUST BE AT THE VERY TOP
const dotenv = require("dotenv");
dotenv.config({ path: "./.env" });

// Debug: Check if .env loaded
console.log("=== ENVIRONMENT VARIABLES CHECK ===");
console.log("PORT:", process.env.PORT || "not set");
console.log("MONGO_URI:", process.env.MONGO_URI ? "Loaded" : "Not loaded");
console.log("JWT_SECRET:", process.env.JWT_SECRET ? "Loaded" : "Not loaded");
console.log("===================================");

// Import routes
const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");
const contactRoutes = require("./routes/contactRoutes");
const adminRoutes = require("./routes/adminRoutes");
const invoiceRoutes = require("./routes/invoiceRoutes");
const estimateRoutes = require("./routes/estimateRoutes");
const galleryRoutes = require("./routes/galleryRoutes");

// Initialize express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Database connection
const MONGO_URI =
  process.env.MONGO_URI || "mongodb://localhost:27017/radhana_art";

// For Mongoose 6+, no options needed
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully");
    console.log("Database:", mongoose.connection.name);
  })
  .catch((err) => {
    console.error(" MongoDB Connection Error:", err.message);
  });

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/invoices", invoiceRoutes);
app.use("/api/estimates", estimateRoutes);
app.use("/api/gallery", galleryRoutes);

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "Radhana Art API is running",
    mongodb:
      mongoose.connection.readyState === 1 ? "connected" : "disconnected",
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error("Error:", err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\nServer running on port ${PORT}`);
  console.log(`API URL: http://localhost:${PORT}/api`);
  console.log(`Health Check: http://localhost:${PORT}/api/health\n`);
});

const express = require("express");
const router = express.Router();
const {
  getDashboardStats,
  getSalesReport,
  getTopProducts,
} = require("../controllers/adminController");
const { protect, admin } = require("../middleware/authMiddleware");

router.get("/stats", protect, admin, getDashboardStats);
router.get("/sales-report", protect, admin, getSalesReport);
router.get("/top-products", protect, admin, getTopProducts);

module.exports = router;

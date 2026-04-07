const express = require("express");
const router = express.Router();
const {
  createEstimate,
  getEstimates,
  getEstimateById,
  updateEstimateStatus,
  deleteEstimate,
} = require("../controllers/estimateController");
const { protect, admin } = require("../middleware/authMiddleware");

router.post("/", protect, admin, createEstimate);
router.get("/", protect, admin, getEstimates);
router.get("/:id", protect, admin, getEstimateById);
router.put("/:id/status", protect, admin, updateEstimateStatus);
router.delete("/:id", protect, admin, deleteEstimate);

module.exports = router;

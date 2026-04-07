const express = require("express");
const router = express.Router();
const {
  createInvoice,
  getInvoices,
  getInvoiceById,
  updateInvoiceStatus,
  deleteInvoice,
} = require("../controllers/invoiceController");
const { protect, admin } = require("../middleware/authMiddleware");

router.post("/", protect, admin, createInvoice);
router.get("/", protect, admin, getInvoices);
router.get("/:id", protect, admin, getInvoiceById);
router.put("/:id/status", protect, admin, updateInvoiceStatus);
router.delete("/:id", protect, admin, deleteInvoice);

module.exports = router;

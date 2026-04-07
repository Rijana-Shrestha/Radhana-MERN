const express = require("express");
const router = express.Router();
const {
  submitContact,
  getContacts,
  markAsRead,
  deleteContact,
} = require("../controllers/contactController");
const { protect, admin } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

router.post("/", upload.single("attachment"), submitContact);
router.get("/", protect, admin, getContacts);
router.put("/:id/read", protect, admin, markAsRead);
router.delete("/:id", protect, admin, deleteContact);

module.exports = router;

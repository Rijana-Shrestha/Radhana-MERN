const express = require("express");
const router = express.Router();
const {
  getGalleryItems,
  getGalleryItemById,
  createGalleryItem,
  updateGalleryItem,
  deleteGalleryItem,
} = require("../controllers/galleryController");
const { protect, admin } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

router.get("/", getGalleryItems);
router.get("/:id", getGalleryItemById);
router.post("/", protect, admin, upload.single("image"), createGalleryItem);
router.put("/:id", protect, admin, upload.single("image"), updateGalleryItem);
router.delete("/:id", protect, admin, deleteGalleryItem);

module.exports = router;

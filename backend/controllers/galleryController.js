const Gallery = require("../models/Gallery");

// @desc    Get all gallery items
// @route   GET /api/gallery
// @access  Public
const getGalleryItems = async (req, res) => {
  try {
    const { category, featured } = req.query;
    let filter = {};
    if (category && category !== "all") filter.category = category;
    if (featured === "true") filter.featured = true;

    const items = await Gallery.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, items });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get gallery item by ID
// @route   GET /api/gallery/:id
// @access  Public
const getGalleryItemById = async (req, res) => {
  try {
    const item = await Gallery.findById(req.params.id);
    if (!item) {
      return res
        .status(404)
        .json({ success: false, message: "Gallery item not found" });
    }
    res.json({ success: true, item });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create gallery item
// @route   POST /api/gallery
// @access  Private/Admin
const createGalleryItem = async (req, res) => {
  try {
    const { title, description, category, featured } = req.body;
    const image = req.file ? `/uploads/gallery/${req.file.filename}` : null;

    if (!image) {
      return res
        .status(400)
        .json({ success: false, message: "Image is required" });
    }

    const item = await Gallery.create({
      title,
      description,
      category,
      image,
      featured: featured === "true",
    });

    res.status(201).json({ success: true, item });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update gallery item
// @route   PUT /api/gallery/:id
// @access  Private/Admin
const updateGalleryItem = async (req, res) => {
  try {
    const item = await Gallery.findById(req.params.id);
    if (!item) {
      return res
        .status(404)
        .json({ success: false, message: "Gallery item not found" });
    }

    const image = req.file
      ? `/uploads/gallery/${req.file.filename}`
      : item.image;

    Object.assign(item, {
      ...req.body,
      image,
      featured: req.body.featured === "true",
    });

    const updatedItem = await item.save();
    res.json({ success: true, item: updatedItem });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete gallery item
// @route   DELETE /api/gallery/:id
// @access  Private/Admin
const deleteGalleryItem = async (req, res) => {
  try {
    const item = await Gallery.findById(req.params.id);
    if (!item) {
      return res
        .status(404)
        .json({ success: false, message: "Gallery item not found" });
    }
    await item.deleteOne();
    res.json({ success: true, message: "Gallery item deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getGalleryItems,
  getGalleryItemById,
  createGalleryItem,
  updateGalleryItem,
  deleteGalleryItem,
};

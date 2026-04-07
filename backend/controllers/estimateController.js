const Estimate = require("../models/Estimate");

// Generate unique estimate number
const generateEstimateNumber = () => {
  const year = new Date().getFullYear();
  const random = Math.floor(Math.random() * 9000 + 1000);
  return `RA-EST-${year}-${random}`;
};

// @desc    Create estimate
// @route   POST /api/estimates
// @access  Private/Admin
const createEstimate = async (req, res) => {
  try {
    const { customerName, validUntil, notes, items } = req.body;

    let subtotal = 0;
    const processedItems = items.map((item) => {
      const amount = item.quantity * item.rate;
      subtotal += amount;
      return { ...item, amount };
    });

    const vat = Math.round(subtotal * 0.13);
    const total = subtotal + vat;

    const estimate = await Estimate.create({
      estimateNumber: generateEstimateNumber(),
      customerName,
      validUntil: new Date(validUntil),
      notes,
      items: processedItems,
      subtotal,
      vat,
      total,
    });

    res.status(201).json({ success: true, estimate });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all estimates
// @route   GET /api/estimates
// @access  Private/Admin
const getEstimates = async (req, res) => {
  try {
    const estimates = await Estimate.find().sort({ createdAt: -1 });
    res.json({ success: true, estimates });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get estimate by ID
// @route   GET /api/estimates/:id
// @access  Private/Admin
const getEstimateById = async (req, res) => {
  try {
    const estimate = await Estimate.findById(req.params.id);
    if (!estimate) {
      return res
        .status(404)
        .json({ success: false, message: "Estimate not found" });
    }
    res.json({ success: true, estimate });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update estimate status
// @route   PUT /api/estimates/:id/status
// @access  Private/Admin
const updateEstimateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const estimate = await Estimate.findById(req.params.id);
    if (!estimate) {
      return res
        .status(404)
        .json({ success: false, message: "Estimate not found" });
    }
    estimate.status = status;
    await estimate.save();
    res.json({ success: true, estimate });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete estimate
// @route   DELETE /api/estimates/:id
// @access  Private/Admin
const deleteEstimate = async (req, res) => {
  try {
    const estimate = await Estimate.findById(req.params.id);
    if (!estimate) {
      return res
        .status(404)
        .json({ success: false, message: "Estimate not found" });
    }
    await estimate.deleteOne();
    res.json({ success: true, message: "Estimate deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createEstimate,
  getEstimates,
  getEstimateById,
  updateEstimateStatus,
  deleteEstimate,
};

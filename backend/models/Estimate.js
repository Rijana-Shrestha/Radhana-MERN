const mongoose = require("mongoose");

const estimateItemSchema = new mongoose.Schema({
  description: String,
  quantity: Number,
  rate: Number,
  amount: Number,
});

const estimateSchema = new mongoose.Schema(
  {
    estimateNumber: {
      type: String,
      unique: true,
      required: true,
    },
    customerName: {
      type: String,
      required: true,
    },
    validUntil: Date,
    notes: String,
    items: [estimateItemSchema],
    subtotal: Number,
    vat: Number,
    total: Number,
    status: {
      type: String,
      enum: ["Draft", "Sent", "Accepted", "Expired"],
      default: "Draft",
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Estimate", estimateSchema);

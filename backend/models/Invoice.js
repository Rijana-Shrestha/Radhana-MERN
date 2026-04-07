const mongoose = require("mongoose");

const invoiceItemSchema = new mongoose.Schema({
  description: String,
  quantity: Number,
  rate: Number,
  amount: Number,
});

const invoiceSchema = new mongoose.Schema(
  {
    invoiceNumber: {
      type: String,
      unique: true,
      required: true,
    },
    customerName: {
      type: String,
      required: true,
    },
    customerPhone: String,
    customerAddress: String,
    customerPAN: String,
    invoiceDate: Date,
    dueDate: Date,
    items: [invoiceItemSchema],
    subtotal: Number,
    vat: Number,
    total: Number,
    amountInWords: String,
    status: {
      type: String,
      enum: ["Unpaid", "Paid", "Overdue"],
      default: "Unpaid",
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

module.exports = mongoose.model("Invoice", invoiceSchema);

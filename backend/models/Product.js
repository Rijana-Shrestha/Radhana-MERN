const mongoose = require("mongoose");

// Product Schema
const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
      maxlength: [100, "Product name cannot exceed 100 characters"],
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: [
        "wooden",
        "qr",
        "keyring",
        "award",
        "numberplate",
        "signboard",
        "neon",
        "mug",
        "leafart",
      ],
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "Price cannot be negative"],
    },
    maxPrice: {
      type: Number,
      default: 0,
    },
    stock: {
      type: Number,
      required: true,
      default: 0,
      min: [0, "Stock cannot be negative"],
    },
    images: [
      {
        type: String,
        required: true,
      },
    ],
    badge: {
      type: String,
      enum: ["", "Popular", "New", "Trending", "Hot", "Sale", "Premium"],
      default: "",
    },
    badgeColor: {
      type: String,
      default: "",
    },
    stars: {
      type: Number,
      default: 5,
      min: 0,
      max: 5,
    },
    reviews: {
      type: Number,
      default: 0,
    },
    popular: {
      type: Boolean,
      default: false,
    },
    inStock: {
      type: Boolean,
      default: true,
    },
    forWho: [
      {
        type: String,
        enum: [
          "mother",
          "father",
          "sister",
          "brother",
          "wife",
          "husband",
          "girlfriend",
          "boyfriend",
          "friend",
        ],
      },
    ],
    festival: [
      {
        type: String,
        enum: [
          "mothers-day",
          "fathers-day",
          "rakhi",
          "dashain",
          "tihar",
          "christmas",
        ],
      },
    ],
    occasion: [
      {
        type: String,
        enum: [
          "anniversary",
          "birthday",
          "wedding",
          "valentines",
          "graduation",
        ],
      },
    ],
    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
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

// Index for search functionality
productSchema.index({ name: "text", description: "text", category: "text" });

module.exports = mongoose.model("Product", productSchema);

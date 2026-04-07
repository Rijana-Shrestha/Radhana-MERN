import React, { useState } from "react";
import { FaTimes } from "react-icons/fa";
import API from "../../services/api";
import toast from "react-hot-toast";

const ProductForm = ({ product, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: product?.name || "",
    description: product?.description || "",
    category: product?.category || "wooden",
    price: product?.price || "",
    maxPrice: product?.maxPrice || "",
    stock: product?.stock || "",
    badge: product?.badge || "",
    status: product?.status || "active",
  });
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setImages(Array.from(e.target.files));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price || !formData.category) {
      toast.error("Please fill all required fields");
      return;
    }

    setLoading(true);
    try {
      const submitData = new FormData();
      Object.keys(formData).forEach((key) =>
        submitData.append(key, formData[key]),
      );
      images.forEach((img) => submitData.append("images", img));

      let response;
      if (product) {
        response = await API.put(`/products/${product._id}`, submitData);
      } else {
        response = await API.post("/products", submitData);
      }

      if (response.data.success) {
        toast.success(
          product
            ? "Product updated successfully"
            : "Product created successfully",
        );
        onSave();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to save product");
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    { value: "wooden", label: "Wooden Engravings" },
    { value: "qr", label: "QR Codes" },
    { value: "keyring", label: "Keyrings" },
    { value: "award", label: "Awards" },
    { value: "numberplate", label: "Number Plates" },
    { value: "signboard", label: "Signboards" },
    { value: "neon", label: "Neon Lights" },
    { value: "mug", label: "Mugs" },
    { value: "leafart", label: "Leaf Art" },
  ];

  const badges = ["", "Popular", "New", "Trending", "Hot", "Sale", "Premium"];

  return (
    <div
      className="fixed inset-0 bg-black/50 z-[200] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-5 border-b sticky top-0 bg-white">
          <h3 className="font-main text-xl text-primary">
            {product ? "Edit Product" : "Add New Product"}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <FaTimes className="text-xl" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="admin-label">Product Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g., Wooden Photo Engraving"
              className="admin-input"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="admin-label">Price (Rs.) *</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="500"
                className="admin-input"
                required
              />
            </div>
            <div>
              <label className="admin-label">Max Price (Rs.)</label>
              <input
                type="number"
                name="maxPrice"
                value={formData.maxPrice}
                onChange={handleChange}
                placeholder="2000"
                className="admin-input"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="admin-label">Category *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="admin-input"
              >
                <option value="">Select Category</option>
                {categories.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="admin-label">Stock Qty</label>
              <input
                type="number"
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                placeholder="99"
                className="admin-input"
              />
            </div>
          </div>

          <div>
            <label className="admin-label">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="3"
              placeholder="Product description..."
              className="admin-input resize-none"
            ></textarea>
          </div>

          <div>
            <label className="admin-label">Product Images</label>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleImageChange}
              className="admin-input"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="admin-label">Badge</label>
              <select
                name="badge"
                value={formData.badge}
                onChange={handleChange}
                className="admin-input"
              >
                {badges.map((b) => (
                  <option key={b} value={b}>
                    {b || "None"}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="admin-label">Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="admin-input"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-primary hover:bg-secondary text-white font-sub font-semibold py-3 rounded-xl transition hover:shadow-lg"
            >
              {loading ? (
                <i className="fas fa-spinner fa-spin"></i>
              ) : (
                "Save Product"
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-6 border-2 border-gray-100 text-gray-600 font-sub font-semibold py-3 rounded-xl hover:bg-gray-50 transition"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductForm;

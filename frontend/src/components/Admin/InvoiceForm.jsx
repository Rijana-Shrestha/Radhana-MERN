import React, { useState } from "react";
import { FaTimes, FaPlus, FaTrashAlt } from "react-icons/fa";
import API from "../../services/api";
import toast from "react-hot-toast";

const InvoiceForm = ({ onClose, onSave }) => {
  const [formData, setFormData] = useState({
    customerName: "",
    customerPhone: "",
    customerAddress: "",
    customerPAN: "",
    invoiceDate: new Date().toISOString().split("T")[0],
    dueDate: new Date(Date.now() + 7 * 86400000).toISOString().split("T")[0],
    items: [{ description: "", quantity: 1, rate: 0 }],
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleItemChange = (index, field, value) => {
    const newItems = [...formData.items];
    newItems[index][field] = value;
    setFormData({ ...formData, items: newItems });
  };

  const addItem = () => {
    setFormData({
      ...formData,
      items: [...formData.items, { description: "", quantity: 1, rate: 0 }],
    });
  };

  const removeItem = (index) => {
    const newItems = formData.items.filter((_, i) => i !== index);
    setFormData({ ...formData, items: newItems });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.customerName || formData.items.length === 0) {
      toast.error("Please fill customer name and at least one item");
      return;
    }

    setLoading(true);
    try {
      const { data } = await API.post("/invoices", formData);
      if (data.success) {
        toast.success("Invoice created successfully");
        onSave();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create invoice");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 z-[200] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-5 border-b sticky top-0 bg-white">
          <h3 className="font-main text-xl text-primary">Create New Invoice</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <FaTimes className="text-xl" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="admin-label">Customer Name *</label>
              <input
                type="text"
                name="customerName"
                value={formData.customerName}
                onChange={handleChange}
                className="admin-input"
                required
              />
            </div>
            <div>
              <label className="admin-label">Phone</label>
              <input
                type="text"
                name="customerPhone"
                value={formData.customerPhone}
                onChange={handleChange}
                className="admin-input"
              />
            </div>
            <div className="col-span-2">
              <label className="admin-label">Address</label>
              <input
                type="text"
                name="customerAddress"
                value={formData.customerAddress}
                onChange={handleChange}
                className="admin-input"
              />
            </div>
            <div>
              <label className="admin-label">PAN Number</label>
              <input
                type="text"
                name="customerPAN"
                value={formData.customerPAN}
                onChange={handleChange}
                className="admin-input"
              />
            </div>
            <div>
              <label className="admin-label">Invoice Date</label>
              <input
                type="date"
                name="invoiceDate"
                value={formData.invoiceDate}
                onChange={handleChange}
                className="admin-input"
              />
            </div>
            <div>
              <label className="admin-label">Due Date</label>
              <input
                type="date"
                name="dueDate"
                value={formData.dueDate}
                onChange={handleChange}
                className="admin-input"
              />
            </div>
          </div>

          <div>
            <label className="admin-label">Invoice Items</label>
            <button
              type="button"
              onClick={addItem}
              className="text-primary text-sm flex items-center gap-1 mt-1"
            >
              <FaPlus /> Add Item
            </button>
          </div>

          <div className="space-y-2">
            {formData.items.map((item, idx) => (
              <div key={idx} className="flex gap-2 items-center">
                <input
                  type="text"
                  placeholder="Description"
                  value={item.description}
                  onChange={(e) =>
                    handleItemChange(idx, "description", e.target.value)
                  }
                  className="flex-1 admin-input"
                />
                <input
                  type="number"
                  placeholder="Qty"
                  value={item.quantity}
                  onChange={(e) =>
                    handleItemChange(idx, "quantity", parseInt(e.target.value))
                  }
                  className="w-20 admin-input text-center"
                />
                <input
                  type="number"
                  placeholder="Rate"
                  value={item.rate}
                  onChange={(e) =>
                    handleItemChange(idx, "rate", parseFloat(e.target.value))
                  }
                  className="w-28 admin-input text-right"
                />
                <button
                  type="button"
                  onClick={() => removeItem(idx)}
                  className="text-red-400 hover:text-red-600"
                >
                  <FaTrashAlt />
                </button>
              </div>
            ))}
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-primary hover:bg-secondary text-white font-sub font-semibold py-3 rounded-xl transition"
            >
              {loading ? (
                <i className="fas fa-spinner fa-spin"></i>
              ) : (
                "Generate Invoice"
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

export default InvoiceForm;

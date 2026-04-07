import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { FaPlus, FaEdit, FaTrashAlt, FaSearch } from "react-icons/fa";
import AdminSidebar from "../../components/Admin/Sidebar";
import ProductForm from "../../components/Admin/ProductForm";
import API from "../../services/api";
import Loader from "../../components/Common/Loader";
import toast from "react-hot-toast";

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const { data } = await API.get("/products?limit=100");
      if (data.success) setProducts(data.products);
    } catch (error) {
      console.error("Error fetching products:", error);
      toast.error("Failed to fetch products");
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (productId) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    try {
      const { data } = await API.delete(`/products/${productId}`);
      if (data.success) {
        toast.success("Product deleted successfully");
        fetchProducts();
      }
    } catch (error) {
      toast.error("Failed to delete product");
    }
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      categoryFilter === "all" || product.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const categories = [
    { value: "all", label: "All" },
    { value: "wooden", label: "Wooden Engravings" },
    { value: "qr", label: "QR Codes" },
    { value: "keyring", label: "Keyrings" },
    { value: "award", label: "Awards" },
    { value: "numberplate", label: "Number Plates" },
    { value: "signboard", label: "Signboards" },
    { value: "neon", label: "Neon Lights" },
    { value: "mug", label: "Mugs" },
  ];

  if (loading) return <Loader />;

  return (
    <>
      <Helmet>
        <title>Products - Admin | Radhana Art</title>
      </Helmet>
      <div className="flex min-h-screen bg-gray-100">
        <AdminSidebar />

        <div className="flex-1 ml-64">
          <header className="bg-white shadow-sm px-6 py-4 sticky top-0 z-40">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="font-main text-xl text-gray-800">
                  Product Management
                </h1>
                <p className="font-sub text-xs text-gray-400 mt-0.5">
                  Manage your product catalog
                </p>
              </div>
              <button
                onClick={() => {
                  setEditingProduct(null);
                  setShowModal(true);
                }}
                className="bg-primary hover:bg-secondary text-white font-sub text-sm font-medium px-5 py-2.5 rounded-xl transition flex items-center gap-2"
              >
                <FaPlus /> Add Product
              </button>
            </div>
          </header>

          <main className="p-6">
            {/* Filters */}
            <div className="flex flex-wrap gap-3 mb-5">
              <div className="relative flex-1 max-w-xs">
                <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary"
                />
              </div>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary"
              >
                {categories.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filteredProducts.map((product) => (
                <div
                  key={product._id}
                  className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100 hover:shadow-md transition group"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={product.images?.[0]}
                      alt={product.name}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-2 left-2">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${product.status === "active" ? "bg-green-500" : "bg-gray-400"} text-white`}
                      >
                        {product.status}
                      </span>
                    </div>
                    {product.badge && (
                      <span className="absolute top-2 right-2 bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                        {product.badge}
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <p className="font-main text-sm text-primary mb-1 truncate">
                      {product.name}
                    </p>
                    <p className="font-sub text-xs text-gray-400 capitalize mb-1">
                      {product.category}
                    </p>
                    <p className="font-sub text-secondary font-bold text-sm">
                      Rs. {product.price.toLocaleString()}
                    </p>
                    <p className="font-sub text-xs text-gray-400 mt-0.5">
                      Stock: {product.stock}
                    </p>
                    <div className="flex gap-2 mt-3">
                      <button
                        onClick={() => {
                          setEditingProduct(product);
                          setShowModal(true);
                        }}
                        className="flex-1 bg-primary/8 text-primary hover:bg-primary hover:text-white font-sub text-xs font-semibold py-2 rounded-xl transition"
                      >
                        <FaEdit className="inline mr-1" /> Edit
                      </button>
                      <button
                        onClick={() => deleteProduct(product._id)}
                        className="flex-1 bg-red-50 text-red-400 hover:bg-red-500 hover:text-white font-sub text-xs font-semibold py-2 rounded-xl transition"
                      >
                        <FaTrashAlt className="inline mr-1" /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </main>
        </div>
      </div>

      {/* Product Form Modal */}
      {showModal && (
        <ProductForm
          product={editingProduct}
          onClose={() => {
            setShowModal(false);
            setEditingProduct(null);
          }}
          onSave={() => {
            fetchProducts();
            setShowModal(false);
            setEditingProduct(null);
          }}
        />
      )}
    </>
  );
};

export default AdminProducts;

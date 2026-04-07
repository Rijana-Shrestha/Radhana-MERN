import React, { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  FaSlidersH,
  FaTh,
  FaList,
  FaTimes,
  FaChevronDown,
  FaChevronUp,
} from "react-icons/fa";
import ProductCard from "../components/Common/ProductCard";
import Loader from "../components/Common/Loader";
import API from "../services/api";

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalProducts, setTotalProducts] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [viewMode, setViewMode] = useState("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    category: searchParams.get("category") || "all",
    minPrice: searchParams.get("minPrice") || "",
    maxPrice: searchParams.get("maxPrice") || "",
    sort: searchParams.get("sort") || "newest",
    forWho: searchParams.get("for") || "",
    occasion: searchParams.get("occ") || "",
    festival: searchParams.get("festival") || "",
    maxprice: searchParams.get("maxprice") || "",
  });

  const [expandedSections, setExpandedSections] = useState({
    price: true,
    category: true,
    occasion: true,
    forWho: true,
  });

  useEffect(() => {
    fetchProducts();
  }, [filters, currentPage]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = {
        page: currentPage,
        limit: 12,
        ...filters,
      };
      Object.keys(params).forEach((key) => {
        if (!params[key] || params[key] === "all") delete params[key];
      });
      const { data } = await API.get("/products", { params });
      if (data.success) {
        setProducts(data.products);
        setTotalProducts(data.totalProducts);
        setTotalPages(data.totalPages);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setCurrentPage(1);
    updateURLParams({ ...filters, [key]: value });
  };

  const updateURLParams = (newFilters) => {
    const params = {};
    Object.keys(newFilters).forEach((key) => {
      if (newFilters[key] && newFilters[key] !== "all") {
        params[key] = newFilters[key];
      }
    });
    setSearchParams(params);
  };

  const clearFilters = () => {
    setFilters({
      category: "all",
      minPrice: "",
      maxPrice: "",
      sort: "newest",
      forWho: "",
      occasion: "",
      festival: "",
      maxprice: "",
    });
    setCurrentPage(1);
    setSearchParams({});
  };

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const categories = [
    { value: "all", label: "All Products" },
    { value: "wooden", label: "Wooden Engravings" },
    { value: "qr", label: "QR Code Stands" },
    { value: "keyring", label: "Custom Keyrings" },
    { value: "award", label: "Awards & Trophies" },
    { value: "numberplate", label: "Number Plates" },
    { value: "signboard", label: "Signboards" },
    { value: "neon", label: "Neon Lights" },
    { value: "mug", label: "Custom Mugs" },
  ];

  const sortOptions = [
    { value: "newest", label: "Newest First" },
    { value: "price-asc", label: "Price: Low to High" },
    { value: "price-desc", label: "Price: High to Low" },
    { value: "popular", label: "Most Popular" },
    { value: "rating", label: "Highest Rated" },
    { value: "name-asc", label: "Name: A to Z" },
  ];

  const occasionOptions = [
    { value: "anniversary", label: "Anniversary" },
    { value: "birthday", label: "Birthday" },
    { value: "wedding", label: "Wedding" },
    { value: "valentines", label: "Valentine's Day" },
    { value: "graduation", label: "Graduation" },
  ];

  const forWhoOptions = [
    { value: "mother", label: "For Mother" },
    { value: "father", label: "For Father" },
    { value: "sister", label: "For Sister" },
    { value: "brother", label: "For Brother" },
    { value: "wife", label: "For Wife" },
    { value: "husband", label: "For Husband" },
    { value: "girlfriend", label: "For Girlfriend" },
    { value: "boyfriend", label: "For Boyfriend" },
    { value: "friend", label: "For Friend" },
  ];

  const FilterSection = ({ title, section, children }) => (
    <div className="border-b border-gray-100 pb-4 mb-4">
      <button
        onClick={() => toggleSection(section)}
        className="w-full flex justify-between items-center font-sub font-semibold text-sm text-gray-700 mb-3"
      >
        {title}
        {expandedSections[section] ? (
          <FaChevronUp className="text-xs text-gray-400" />
        ) : (
          <FaChevronDown className="text-xs text-gray-400" />
        )}
      </button>
      {expandedSections[section] && children}
    </div>
  );

  return (
    <>
      <Helmet>
        <title>Products - Radhana Art</title>
        <meta
          name="description"
          content="Browse our collection of premium laser-engraved products. Custom wooden gifts, QR codes, keyrings, awards and more."
        />
      </Helmet>

      {/* Page Header */}
      <section className="py-8 md:py-10 px-6 md:px-8 lg:px-12 bg-gradient-to-br from-slate-50 via-blue-50/30 to-pink-50/30 lotus-bg">
        <div className="container mx-auto">
          <div className="flex items-center gap-2 font-sub text-sm text-gray-400 mb-3">
            <Link to="/" className="hover:text-primary transition">
              Home
            </Link>
            <i className="fas fa-chevron-right text-[9px]"></i>
            <span className="text-secondary font-medium">Products</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="font-main text-2xl md:text-3xl lg:text-4xl text-gray-800 mb-1">
                All Products
              </h1>
              <p className="font-sub text-gray-400 text-sm">
                Explore our full collection of laser-engraved products
              </p>
            </div>
            <button
              onClick={() => setShowFilters(true)}
              className="lg:hidden flex items-center gap-2 bg-primary text-white font-sub text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-secondary transition self-start"
            >
              <FaSlidersH /> Filters & Sort
            </button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8 px-4 md:px-8 lg:px-12">
        <div className="container mx-auto">
          <div className="flex gap-7">
            {/* Desktop Sidebar */}
            <aside className="hidden lg:block w-64 flex-shrink-0">
              <div className="bg-white rounded-2xl shadow-sm p-5 sticky top-28">
                <div className="flex justify-between items-center mb-5">
                  <h2 className="font-main text-lg text-gray-800">Filters</h2>
                  <button
                    onClick={clearFilters}
                    className="font-sub text-xs text-secondary hover:text-pink-700 transition font-medium"
                  >
                    Clear All
                  </button>
                </div>

                {/* Price Filter */}
                <FilterSection title="Price Range" section="price">
                  <div className="space-y-3">
                    <div className="flex gap-2">
                      <input
                        type="number"
                        placeholder="Min"
                        value={filters.minPrice}
                        onChange={(e) =>
                          handleFilterChange("minPrice", e.target.value)
                        }
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary"
                      />
                      <input
                        type="number"
                        placeholder="Max"
                        value={filters.maxPrice}
                        onChange={(e) =>
                          handleFilterChange("maxPrice", e.target.value)
                        }
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <button
                        onClick={() => {
                          handleFilterChange("maxprice", 500);
                          handleFilterChange("minPrice", "");
                          handleFilterChange("maxPrice", "");
                        }}
                        className="w-full text-left font-sub text-xs text-gray-600 hover:text-secondary transition px-2 py-1.5 rounded-lg hover:bg-secondary/5"
                      >
                        Under Rs. 500
                      </button>
                      <button
                        onClick={() => {
                          handleFilterChange("maxprice", 1000);
                          handleFilterChange("minPrice", "");
                          handleFilterChange("maxPrice", "");
                        }}
                        className="w-full text-left font-sub text-xs text-gray-600 hover:text-secondary transition px-2 py-1.5 rounded-lg hover:bg-secondary/5"
                      >
                        Under Rs. 1,000
                      </button>
                      <button
                        onClick={() => {
                          handleFilterChange("maxprice", 1500);
                          handleFilterChange("minPrice", "");
                          handleFilterChange("maxPrice", "");
                        }}
                        className="w-full text-left font-sub text-xs text-gray-600 hover:text-secondary transition px-2 py-1.5 rounded-lg hover:bg-secondary/5"
                      >
                        Under Rs. 1,500
                      </button>
                    </div>
                  </div>
                </FilterSection>

                {/* Category Filter */}
                <FilterSection title="Category" section="category">
                  <div className="space-y-1.5">
                    {categories.map((cat) => (
                      <label
                        key={cat.value}
                        className="flex items-center gap-2 cursor-pointer py-1.5"
                      >
                        <input
                          type="radio"
                          name="category"
                          value={cat.value}
                          checked={filters.category === cat.value}
                          onChange={(e) =>
                            handleFilterChange("category", e.target.value)
                          }
                          className="w-4 h-4 text-primary"
                        />
                        <span className="font-sub text-sm text-gray-600">
                          {cat.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </FilterSection>

                {/* Occasion Filter */}
                <FilterSection title="Occasion" section="occasion">
                  <div className="space-y-1.5">
                    {occasionOptions.map((occ) => (
                      <label
                        key={occ.value}
                        className="flex items-center gap-2 cursor-pointer py-1.5"
                      >
                        <input
                          type="checkbox"
                          value={occ.value}
                          checked={filters.occasion === occ.value}
                          onChange={(e) =>
                            handleFilterChange(
                              "occasion",
                              e.target.checked ? occ.value : "",
                            )
                          }
                          className="w-4 h-4 text-primary rounded"
                        />
                        <span className="font-sub text-sm text-gray-600">
                          {occ.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </FilterSection>

                {/* For Whom Filter */}
                <FilterSection title="Gift For" section="forWho">
                  <div className="space-y-1.5">
                    {forWhoOptions.map((person) => (
                      <label
                        key={person.value}
                        className="flex items-center gap-2 cursor-pointer py-1.5"
                      >
                        <input
                          type="checkbox"
                          value={person.value}
                          checked={filters.forWho === person.value}
                          onChange={(e) =>
                            handleFilterChange(
                              "forWho",
                              e.target.checked ? person.value : "",
                            )
                          }
                          className="w-4 h-4 text-primary rounded"
                        />
                        <span className="font-sub text-sm text-gray-600">
                          {person.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </FilterSection>
              </div>
            </aside>

            {/* Product Grid */}
            <div className="flex-1 min-w-0">
              {/* Top Bar */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-5">
                <p className="font-sub text-sm text-gray-500">
                  Showing{" "}
                  <span className="font-semibold text-gray-800">
                    {totalProducts}
                  </span>{" "}
                  results
                </p>
                <div className="flex items-center gap-3">
                  <select
                    value={filters.sort}
                    onChange={(e) => handleFilterChange("sort", e.target.value)}
                    className="font-sub text-sm border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:border-primary bg-white text-gray-600 cursor-pointer"
                  >
                    {sortOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <div className="flex border border-gray-200 rounded-xl overflow-hidden">
                    <button
                      onClick={() => setViewMode("grid")}
                      className={`px-3 py-2 transition ${viewMode === "grid" ? "bg-primary text-white" : "bg-white text-gray-400 hover:text-primary"}`}
                    >
                      <FaTh />
                    </button>
                    <button
                      onClick={() => setViewMode("list")}
                      className={`px-3 py-2 transition ${viewMode === "list" ? "bg-primary text-white" : "bg-white text-gray-400 hover:text-primary"}`}
                    >
                      <FaList />
                    </button>
                  </div>
                </div>
              </div>

              {/* Active Filters */}
              {(filters.category !== "all" ||
                filters.minPrice ||
                filters.maxPrice ||
                filters.maxprice ||
                filters.occasion ||
                filters.forWho) && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {filters.category !== "all" && (
                    <FilterChip
                      label={`Category: ${categories.find((c) => c.value === filters.category)?.label}`}
                      onRemove={() => handleFilterChange("category", "all")}
                    />
                  )}
                  {filters.maxprice && (
                    <FilterChip
                      label={`Under Rs. ${filters.maxprice}`}
                      onRemove={() => {
                        handleFilterChange("maxprice", "");
                      }}
                    />
                  )}
                  {filters.occasion && (
                    <FilterChip
                      label={`Occasion: ${occasionOptions.find((o) => o.value === filters.occasion)?.label}`}
                      onRemove={() => handleFilterChange("occasion", "")}
                    />
                  )}
                  {filters.forWho && (
                    <FilterChip
                      label={`For: ${forWhoOptions.find((f) => f.value === filters.forWho)?.label}`}
                      onRemove={() => handleFilterChange("forWho", "")}
                    />
                  )}
                  {(filters.minPrice || filters.maxPrice) && (
                    <FilterChip
                      label={`Price: ${filters.minPrice || "0"} - ${filters.maxPrice || "∞"}`}
                      onRemove={() => {
                        handleFilterChange("minPrice", "");
                        handleFilterChange("maxPrice", "");
                      }}
                    />
                  )}
                  <button
                    onClick={clearFilters}
                    className="text-xs text-red-400 hover:text-red-600 font-medium"
                  >
                    Clear All
                  </button>
                </div>
              )}

              {/* Products */}
              {loading ? (
                <Loader />
              ) : products.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-2xl shadow-sm">
                  <i className="fas fa-box-open text-5xl text-gray-200 mb-4 block"></i>
                  <h3 className="font-main text-xl text-gray-500 mb-2">
                    No products found
                  </h3>
                  <p className="font-sub text-gray-400 text-sm mb-5">
                    Try adjusting your filters
                  </p>
                  <button
                    onClick={clearFilters}
                    className="bg-primary text-white font-sub text-sm font-medium px-6 py-2.5 rounded-xl hover:bg-secondary transition"
                  >
                    Clear Filters
                  </button>
                </div>
              ) : (
                <div
                  className={`grid ${viewMode === "grid" ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5" : "flex flex-col gap-4"}`}
                >
                  {products.map((product) => (
                    <ProductCard
                      key={product._id}
                      product={product}
                      viewMode={viewMode}
                    />
                  ))}
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center mt-10 gap-2">
                  <button
                    onClick={() =>
                      setCurrentPage((prev) => Math.max(1, prev - 1))
                    }
                    disabled={currentPage === 1}
                    className="px-4 py-2 border border-gray-200 rounded-lg text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition"
                  >
                    Previous
                  </button>
                  {[...Array(Math.min(5, totalPages))].map((_, i) => {
                    let pageNum = i + 1;
                    if (totalPages > 5 && currentPage > 3)
                      pageNum = currentPage - 2 + i;
                    if (pageNum <= totalPages)
                      return (
                        <button
                          key={pageNum}
                          onClick={() => setCurrentPage(pageNum)}
                          className={`px-4 py-2 rounded-lg text-sm transition ${currentPage === pageNum ? "bg-primary text-white" : "border border-gray-200 hover:bg-gray-50"}`}
                        >
                          {pageNum}
                        </button>
                      );
                    return null;
                  })}
                  <button
                    onClick={() =>
                      setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                    }
                    disabled={currentPage === totalPages}
                    className="px-4 py-2 border border-gray-200 rounded-lg text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition"
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

const FilterChip = ({ label, onRemove }) => (
  <button
    onClick={onRemove}
    className="flex items-center gap-1.5 bg-primary/10 text-primary border border-primary/20 font-sub text-xs font-medium px-3 py-1.5 rounded-full hover:bg-secondary/10 hover:text-secondary hover:border-secondary/20 transition"
  >
    {label} <FaTimes className="text-[10px]" />
  </button>
);

export default Products;

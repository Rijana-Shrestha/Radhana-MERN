import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { FaSearch, FaTimes } from "react-icons/fa";
import API from "../services/api";
import Loader from "../components/Common/Loader";
import Lightbox from "../components/Common/Lightbox";

const Gallery = () => {
  const [galleryItems, setGalleryItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchGalleryItems();
  }, [selectedCategory]);

  const fetchGalleryItems = async () => {
    setLoading(true);
    try {
      const params =
        selectedCategory !== "all" ? { category: selectedCategory } : {};
      const { data } = await API.get("/gallery", { params });
      if (data.success) {
        setGalleryItems(data.items);
      }
    } catch (error) {
      console.error("Error fetching gallery:", error);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    { value: "all", label: "All Work", icon: "fa-th-large" },
    { value: "wooden", label: "Wooden Engraving", icon: "fa-tree" },
    { value: "qr", label: "QR Codes", icon: "fa-qrcode" },
    { value: "keyring", label: "Keyrings", icon: "fa-key" },
    { value: "award", label: "Awards", icon: "fa-trophy" },
    { value: "numberplate", label: "Number Plates", icon: "fa-car" },
    { value: "signboard", label: "Signboards", icon: "fa-sign-hanging" },
    { value: "mug", label: "Mugs", icon: "fa-mug-hot" },
    { value: "neon", label: "Neon Lights", icon: "fa-lightbulb" },
  ];

  const filteredItems = galleryItems.filter(
    (item) =>
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description?.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const openLightbox = (index) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const getImageUrls = () => filteredItems.map((item) => item.image);

  return (
    <>
      <Helmet>
        <title>Gallery - Radhana Art</title>
        <meta
          name="description"
          content="Browse our portfolio of laser-engraved products. See real customer creations including wooden engravings, QR codes, keyrings, awards and more."
        />
      </Helmet>

      <Lightbox
        images={getImageUrls()}
        currentIndex={currentImageIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNext={() =>
          setCurrentImageIndex((currentImageIndex + 1) % filteredItems.length)
        }
        onPrev={() =>
          setCurrentImageIndex(
            (currentImageIndex - 1 + filteredItems.length) %
              filteredItems.length,
          )
        }
      />

      {/* Page Hero */}
      <section className="py-12 md:py-16 px-6 md:px-8 lg:px-12 bg-gradient-to-br from-slate-50 via-blue-50/30 to-pink-50/30 lotus-bg relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="container mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary border border-secondary/20 rounded-full px-4 py-1.5 text-sm font-sub font-medium mb-4">
            <i className="fas fa-images text-xs"></i> Real Work, Real Customers
          </div>
          <h1 className="font-main text-3xl md:text-4xl lg:text-5xl text-gray-800 mb-3">
            Our Gallery
          </h1>
          <p className="font-sub text-gray-400 text-[15px] max-w-xl mx-auto mb-4">
            Browse real engravings crafted from our customers' photos — every
            piece unique, every piece handmade with love
          </p>
          <div className="flex items-center justify-center gap-2 font-sub text-sm text-gray-400">
            <Link to="/" className="hover:text-primary transition">
              Home
            </Link>
            <i className="fas fa-chevron-right text-[9px]"></i>
            <span className="text-secondary font-medium">Gallery</span>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="bg-white border-b border-gray-100 sticky top-[88px] z-40 shadow-sm">
        <div className="container mx-auto px-4 md:px-8 lg:px-12 py-3">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`flex-shrink-0 px-4 py-2 rounded-xl font-sub text-sm font-medium transition-all duration-200 flex items-center gap-1.5 ${
                  selectedCategory === cat.value
                    ? "bg-primary text-white border-primary"
                    : "bg-white text-gray-600 border border-gray-200 hover:border-primary hover:text-primary"
                }`}
              >
                <i className={`fas ${cat.icon} text-xs`}></i> {cat.label}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="mt-3 relative">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
            <input
              type="text"
              placeholder="Search gallery..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-10 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <FaTimes />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between mt-3">
            <p className="font-sub text-sm text-gray-400">
              Showing{" "}
              <span className="font-semibold text-gray-700">
                {filteredItems.length}
              </span>{" "}
              photos
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-10 px-4 md:px-8 lg:px-12 bg-white min-h-[400px]">
        <div className="container mx-auto">
          {loading ? (
            <Loader />
          ) : filteredItems.length === 0 ? (
            <div className="text-center py-20">
              <i className="fas fa-images text-5xl text-gray-200 mb-4 block"></i>
              <h3 className="font-main text-xl text-gray-500 mb-2">
                No photos in this category
              </h3>
              <p className="font-sub text-gray-400 text-sm">
                Check back soon or browse all work
              </p>
            </div>
          ) : (
            <div className="columns-2 md:columns-3 lg:columns-4 gap-3 md:gap-4 space-y-3 md:space-y-4">
              {filteredItems.map((item, index) => (
                <div
                  key={item._id}
                  className="break-inside-avoid group relative overflow-hidden rounded-2xl cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300"
                  onClick={() => openLightbox(index)}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                    <span className="font-sub text-[10px] text-white/70 uppercase tracking-wider mb-1 capitalize">
                      {categories.find((c) => c.value === item.category)
                        ?.label || item.category}
                    </span>
                    <h3 className="font-main text-white text-sm leading-tight mb-2">
                      {item.title}
                    </h3>
                    <div className="flex items-center gap-2">
                      <span className="bg-white/20 backdrop-blur-sm text-white font-sub text-xs px-2.5 py-1 rounded-lg flex items-center gap-1">
                        <i className="fas fa-eye text-[9px]"></i> View
                      </span>
                      <a
                        href={`https://wa.me/9779823939106?text=Hi! I'm interested in ordering something like: ${encodeURIComponent(item.title)}`}
                        onClick={(e) => e.stopPropagation()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-green-600/90 backdrop-blur-sm text-white font-sub text-xs px-2.5 py-1 rounded-lg flex items-center gap-1 hover:bg-green-600 transition"
                      >
                        <i className="fab fa-whatsapp text-[10px]"></i> Order
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-14 bg-gradient-to-br from-secondary via-pink-600 to-secondary px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.06] text-white text-[400px] font-main leading-none flex items-center justify-center pointer-events-none select-none">
          ॐ
        </div>
        <div className="container mx-auto relative z-10">
          <h2 className="font-main text-white text-2xl md:text-3xl mb-3">
            Want Your Creation Featured Here?
          </h2>
          <p className="font-sub text-pink-100 text-[15px] mb-7 max-w-lg mx-auto">
            Share your order photos with us on WhatsApp and join our gallery of
            happy customers!
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="https://wa.me/9779823939106"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white text-secondary font-sub font-semibold px-8 py-3.5 rounded-xl hover:bg-gray-50 transition hover:shadow-lg hover:-translate-y-0.5"
            >
              <i className="fab fa-whatsapp text-green-500 text-xl"></i> Order &
              Get Featured
            </a>
            <Link
              to="/products"
              className="inline-flex items-center justify-center gap-2 bg-white/20 border border-white/30 text-white font-sub font-semibold px-8 py-3.5 rounded-xl hover:bg-white/30 transition hover:-translate-y-0.5"
            >
              <i className="fas fa-store text-xl"></i> Browse Products
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Gallery;

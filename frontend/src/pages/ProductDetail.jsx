import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  FaStar,
  FaStarHalfAlt,
  FaShoppingCart,
  FaWhatsapp,
  FaHeart,
  FaShare,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import { useCart } from "../context/CartContext";
import API from "../services/api";
import Loader from "../components/Common/Loader";
import Lightbox from "../components/Common/Lightbox";

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [relatedProducts, setRelatedProducts] = useState([]);

  useEffect(() => {
    fetchProduct();
    window.scrollTo(0, 0);
  }, [id]);

  const fetchProduct = async () => {
    setLoading(true);
    try {
      const { data } = await API.get(`/products/${id}`);
      if (data.success) {
        setProduct(data.product);
        fetchRelatedProducts(data.product.category);
      }
    } catch (error) {
      console.error("Error fetching product:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRelatedProducts = async (category) => {
    try {
      const { data } = await API.get(`/products?category=${category}&limit=4`);
      if (data.success) {
        setRelatedProducts(
          data.products.filter((p) => p._id !== id).slice(0, 4),
        );
      }
    } catch (error) {
      console.error("Error fetching related products:", error);
    }
  };

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    return (
      <div className="flex items-center gap-1">
        {[...Array(fullStars)].map((_, i) => (
          <FaStar key={i} className="text-amber-400 text-sm" />
        ))}
        {hasHalfStar && <FaStarHalfAlt className="text-amber-400 text-sm" />}
        {[...Array(5 - Math.ceil(rating))].map((_, i) => (
          <FaStar key={i} className="text-gray-200 text-sm" />
        ))}
        <span className="font-sub text-xs text-gray-400 ml-1">
          ({product?.reviews || 0} reviews)
        </span>
      </div>
    );
  };

  if (loading) return <Loader />;
  if (!product)
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <i className="fas fa-box-open text-5xl text-gray-300 mb-4 block"></i>
        <h2 className="font-main text-2xl text-gray-600 mb-2">
          Product Not Found
        </h2>
        <Link to="/products" className="text-primary hover:underline">
          Browse Products
        </Link>
      </div>
    );

  return (
    <>
      <Helmet>
        <title>{product.name} - Radhana Art</title>
        <meta name="description" content={product.description} />
      </Helmet>

      <Lightbox
        images={product.images}
        currentIndex={selectedImage}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNext={() =>
          setSelectedImage((selectedImage + 1) % product.images.length)
        }
        onPrev={() =>
          setSelectedImage(
            (selectedImage - 1 + product.images.length) % product.images.length,
          )
        }
      />

      <div className="container mx-auto px-4 md:px-8 lg:px-12 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 font-sub text-sm text-gray-400 mb-6">
          <Link to="/" className="hover:text-primary transition">
            Home
          </Link>
          <i className="fas fa-chevron-right text-[9px]"></i>
          <Link to="/products" className="hover:text-primary transition">
            Products
          </Link>
          <i className="fas fa-chevron-right text-[9px]"></i>
          <span className="text-secondary font-medium truncate">
            {product.name}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Product Images */}
          <div>
            <div
              className="relative bg-gray-100 rounded-2xl overflow-hidden mb-4 cursor-pointer"
              onClick={() => setLightboxOpen(true)}
            >
              <img
                src={product.images?.[selectedImage]}
                alt={product.name}
                className="w-full h-96 object-cover"
              />
              {product.badge && (
                <span
                  className={`absolute top-4 left-4 ${product.badgeColor || "bg-primary"} text-white text-xs font-bold px-3 py-1 rounded-full`}
                >
                  {product.badge}
                </span>
              )}
            </div>
            <div className="flex gap-3 overflow-x-auto">
              {product.images?.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition ${selectedImage === idx ? "border-primary" : "border-transparent"}`}
                >
                  <img
                    src={img}
                    alt={`${product.name} ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <h1 className="font-main text-2xl md:text-3xl lg:text-4xl text-gray-800 mb-3">
              {product.name}
            </h1>
            {renderStars(product.stars || 5)}
            <div className="mt-4 mb-4">
              <p className="font-sub text-gray-400 text-[10px]">
                Starting from
              </p>
              <p className="font-sub text-secondary font-bold text-3xl">
                Rs. {product.price.toLocaleString()}
              </p>
              {product.maxPrice > 0 && (
                <p className="font-sub text-gray-300 text-sm">
                  Up to Rs. {product.maxPrice.toLocaleString()}
                </p>
              )}
            </div>
            <p className="font-sub text-gray-500 text-sm leading-relaxed mb-6">
              {product.description}
            </p>

            {/* Stock Status */}
            <div className="mb-6">
              <p
                className={`font-sub text-sm font-medium ${product.inStock ? "text-green-600" : "text-red-500"}`}
              >
                <i
                  className={`fas ${product.inStock ? "fa-check-circle" : "fa-times-circle"} mr-2`}
                ></i>
                {product.inStock ? "In Stock" : "Out of Stock"}
              </p>
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-6">
              <span className="font-sub text-sm text-gray-600 font-medium">
                Quantity:
              </span>
              <div className="flex items-center border-2 border-gray-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 flex items-center justify-center text-gray-500 hover:bg-gray-100 transition font-bold text-lg"
                >
                  −
                </button>
                <span className="w-12 text-center font-sub font-semibold text-sm">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 flex items-center justify-center text-gray-500 hover:bg-gray-100 transition font-bold text-lg"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <button
                onClick={() => addToCart(product, quantity)}
                disabled={!product.inStock}
                className={`flex-1 flex items-center justify-center gap-2 ${product.inStock ? "bg-primary hover:bg-secondary" : "bg-gray-300 cursor-not-allowed"} text-white font-sub font-semibold py-3.5 rounded-xl transition-all hover:shadow-lg`}
              >
                <FaShoppingCart /> Add to Cart
              </button>
              <a
                href={`https://wa.me/9779823939106?text=Hi! I'm interested in: ${encodeURIComponent(product.name)} (Quantity: ${quantity})`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-sub font-semibold py-3.5 rounded-xl transition-all hover:shadow-lg"
              >
                <FaWhatsapp /> Order on WhatsApp
              </a>
            </div>

            <div className="flex gap-4 pt-4 border-t border-gray-100">
              <button className="flex items-center gap-2 text-gray-400 hover:text-secondary transition text-sm">
                <FaHeart /> Save to Wishlist
              </button>
              <button className="flex items-center gap-2 text-gray-400 hover:text-primary transition text-sm">
                <FaShare /> Share
              </button>
            </div>

            {/* Product Details */}
            <div className="mt-6 bg-gray-50 rounded-xl p-4">
              <h3 className="font-sub font-semibold text-gray-800 text-sm mb-3">
                Product Details
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Category:</span>
                  <span className="text-gray-700 capitalize">
                    {product.category}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">SKU:</span>
                  <span className="text-gray-700">
                    {product._id?.slice(-8)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Material:</span>
                  <span className="text-gray-700">Premium Wood / Acrylic</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Processing Time:</span>
                  <span className="text-gray-700">2-3 Business Days</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="font-main text-2xl text-gray-800 mb-6">
              You May Also Like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
};

// Simple ProductCard for related products
const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">
      <div className="relative overflow-hidden">
        <img
          src={product.images?.[0]}
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.badge && (
          <span
            className={`absolute top-3 left-3 bg-primary text-white text-[10px] font-bold px-2 py-1 rounded-full`}
          >
            {product.badge}
          </span>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-main text-sm text-primary mb-1 truncate">
          {product.name}
        </h3>
        <p className="font-sub text-secondary font-bold text-base mb-3">
          Rs. {product.price.toLocaleString()}
        </p>
        <button
          onClick={() => addToCart(product, 1)}
          className="w-full bg-primary hover:bg-secondary text-white font-sub text-xs font-medium py-2 rounded-xl transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductDetail;

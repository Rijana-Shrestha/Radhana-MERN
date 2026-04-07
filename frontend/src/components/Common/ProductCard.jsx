import React from "react";
import { Link } from "react-router-dom";
import { FaStar, FaShoppingCart, FaWhatsapp, FaEye } from "react-icons/fa";
import { useCart } from "../../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <FaStar
        key={i}
        className={`text-xs ${i < rating ? "text-amber-400" : "text-gray-200"}`}
      />
    ));
  };

  const badgeColors = {
    Popular: "bg-green-500",
    New: "bg-secondary",
    Trending: "bg-primary",
    Hot: "bg-orange-500",
    Sale: "bg-red-500",
    Premium: "bg-purple-600",
  };

  return (
    <div className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden hover:-translate-y-1.5">
      <div className="relative overflow-hidden">
        <img
          src={product.images?.[0]}
          alt={product.name}
          className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.badge && (
          <span
            className={`absolute top-3 left-3 ${badgeColors[product.badge] || "bg-primary"} text-white text-[11px] font-sub font-bold px-2.5 py-1 rounded-full shadow`}
          >
            {product.badge}
          </span>
        )}
        {!product.inStock && (
          <span className="absolute top-3 right-3 bg-gray-500 text-white text-[10px] font-sub px-2 py-0.5 rounded-full">
            Out of Stock
          </span>
        )}
        <Link
          to={`/product/${product._id}`}
          className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm text-primary hover:bg-primary hover:text-white font-sub text-xs font-medium px-3 py-1.5 rounded-xl transition-all opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 shadow"
        >
          <FaEye className="inline mr-1 text-xs" /> Quick View
        </Link>
      </div>

      <div className="p-4 flex flex-col">
        <h3 className="font-main text-[16px] text-primary mb-1 group-hover:text-secondary transition-colors line-clamp-1">
          {product.name}
        </h3>
        <p className="font-sub text-gray-400 text-xs leading-relaxed mb-2 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center gap-1 mb-3">
          {renderStars(product.stars || 5)}
          <span className="font-sub text-xs text-gray-400 ml-1">
            ({product.reviews || 0})
          </span>
        </div>

        <div className="flex items-end justify-between mb-3">
          <div>
            <p className="font-sub text-gray-400 text-[10px]">Starting from</p>
            <p className="font-sub text-secondary font-bold text-xl">
              Rs. {product.price.toLocaleString()}
            </p>
            {product.maxPrice > 0 && (
              <p className="font-sub text-gray-300 text-[10px]">
                Up to Rs. {product.maxPrice.toLocaleString()}
              </p>
            )}
          </div>
          <span className="font-sub text-[10px] text-gray-400 bg-gray-50 border border-gray-100 px-2 py-1 rounded-lg capitalize">
            {product.category}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => addToCart(product, 1)}
            disabled={!product.inStock}
            className={`flex items-center justify-center gap-1.5 ${product.inStock ? "bg-primary hover:bg-secondary" : "bg-gray-300 cursor-not-allowed"} text-white py-2.5 rounded-xl font-sub text-xs font-medium transition-all ${product.inStock ? "hover:shadow-lg" : ""}`}
          >
            <FaShoppingCart className="text-sm" /> Add to Cart
          </button>
          <a
            href={`https://wa.me/9779823939106?text=Hi! I'm interested in: ${encodeURIComponent(product.name)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 bg-green-600 hover:bg-green-700 text-white py-2.5 rounded-xl font-sub text-xs font-medium transition-all hover:shadow-lg"
          >
            <FaWhatsapp className="text-sm" /> WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

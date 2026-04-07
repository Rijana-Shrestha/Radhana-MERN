import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaSearch,
  FaUser,
  FaShoppingCart,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchSuggestions, setSearchSuggestions] = useState([]);
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuth();
  const { itemCount } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const handleSearch = async (value) => {
    setSearchQuery(value);
    if (value.length > 2) {
      try {
        const response = await fetch(`/api/products/search?q=${value}`);
        const data = await response.json();
        if (data.success) {
          setSearchSuggestions(data.products.slice(0, 5));
        }
      } catch (error) {
        console.error("Search error:", error);
      }
    } else {
      setSearchSuggestions([]);
    }
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "Gallery", path: "/gallery" },
    { name: "About Us", path: "/about-us" },
    { name: "FAQ", path: "/faq" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 bg-white transition-all duration-300 ${isScrolled ? "shadow-md" : "shadow-sm"}`}
      style={{ position: "sticky", top: 0 }}
    >
      <div className="container mx-auto px-4 md:px-8 lg:px-12">
        <div className="flex justify-between items-center py-3 md:py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-all duration-300">
              <span className="text-white font-bold font-main text-lg md:text-xl">
                RA
              </span>
            </div>
            <div>
              <span className="font-main text-primary text-lg md:text-[22px] font-bold leading-tight block">
                Radhana Art
              </span>
              <span className="font-sub text-[10px] text-gray-400 hidden md:block">
                Laser Engraving · Kathmandu
              </span>
            </div>
          </Link>

          {/* Desktop Search */}
          <div className="hidden lg:flex flex-1 max-w-xl mx-6 relative">
            <div className="relative w-full">
              <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Search products..."
                className="font-sub w-full py-2.5 pl-10 pr-4 border-2 border-gray-100 bg-gray-50 rounded-xl focus:outline-none focus:border-primary focus:bg-white transition-all duration-200 text-sm"
              />
              {searchSuggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-lg border border-gray-100 z-50 overflow-hidden">
                  {searchSuggestions.map((product) => (
                    <Link
                      key={product._id}
                      to={`/product/${product._id}`}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors"
                    >
                      <img
                        src={product.images?.[0]}
                        alt={product.name}
                        className="w-10 h-10 rounded-lg object-cover"
                      />
                      <div>
                        <p className="font-sub text-sm text-gray-800 font-medium">
                          {product.name}
                        </p>
                        <p className="font-sub text-xs text-gray-400">
                          Rs. {product.price.toLocaleString()}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Desktop Icons */}
          <div className="hidden lg:flex items-center gap-5">
            <Link
              to={isAuthenticated ? "/profile" : "/login"}
              className="text-gray-600 hover:text-primary transition-colors"
            >
              <FaUser size={22} />
            </Link>
            <Link
              to="/cart"
              className="relative text-gray-600 hover:text-primary transition-colors"
            >
              <FaShoppingCart size={22} />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-secondary text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
            {isAuthenticated && user?.role === "admin" && (
              <Link
                to="/admin"
                className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-secondary transition"
              >
                Admin
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-gray-700 hover:text-primary transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex gap-1 items-center justify-center text-[14px] mt-2 pt-2.5 border-t border-gray-100">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`nav-link relative px-3 py-1.5 font-medium transition-colors ${location.pathname === link.path ? "text-secondary" : "text-gray-700 hover:text-secondary"}`}
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-secondary transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
        </nav>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-gray-100 pt-4 animate-fadeInUp">
            <div className="relative mb-4">
              <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
              <input
                type="text"
                placeholder="Search products..."
                className="font-sub w-full py-2.5 pl-10 pr-4 border-2 border-gray-100 bg-gray-50 rounded-xl focus:outline-none focus:border-primary text-sm"
              />
            </div>
            <nav className="font-sub flex flex-col">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`py-3 border-b border-gray-100 text-sm ${location.pathname === link.path ? "text-secondary font-medium" : "text-gray-700"}`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-100">
                <Link
                  to={isAuthenticated ? "/profile" : "/login"}
                  className="text-gray-600"
                >
                  <FaUser size={22} />
                </Link>
                <Link to="/cart" className="relative text-gray-600">
                  <FaShoppingCart size={22} />
                  {itemCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-secondary text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                      {itemCount}
                    </span>
                  )}
                </Link>
                {isAuthenticated && user?.role === "admin" && (
                  <Link
                    to="/admin"
                    className="bg-primary text-white px-4 py-2 rounded-lg text-sm"
                  >
                    Admin
                  </Link>
                )}
              </div>
            </nav>
          </div>
        )}
      </div>

      <style jsx>{`
        .nav-link::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background: #d93a6a;
          transition: width 0.3s ease;
        }
        .nav-link:hover::after {
          width: 100%;
        }
      `}</style>
    </header>
  );
};

export default Header;

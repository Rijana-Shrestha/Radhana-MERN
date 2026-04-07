import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaClock,
} from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white pt-12 pb-6">
      <div className="container mx-auto px-4 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold font-main text-lg">
                  RA
                </span>
              </div>
              <div>
                <h3 className="font-main text-lg font-semibold text-amber-400">
                  Radhana Art
                </h3>
                <p className="font-sub text-xs text-gray-500">
                  Laser Engraving · Kathmandu
                </p>
              </div>
            </div>
            <p className="font-sub text-gray-400 text-sm mb-4 leading-relaxed">
              Crafting premium laser engravings inspired by the divine love of
              Radha &amp; Krishna.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-all hover:scale-110"
              >
                <FaFacebookF className="text-white text-sm" />
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-gradient-to-br from-purple-600 to-pink-500 rounded-full flex items-center justify-center hover:opacity-80 transition-all hover:scale-110"
              >
                <FaInstagram className="text-white text-sm" />
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-700 transition-all hover:scale-110"
              >
                <FaYoutube className="text-white text-sm" />
              </a>
              <a
                href="https://wa.me/9779823939106"
                className="w-9 h-9 bg-green-600 rounded-full flex items-center justify-center hover:bg-green-700 transition-all hover:scale-110"
              >
                <FaWhatsapp className="text-white text-sm" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-main text-base text-amber-400 mb-4">
              Quick Links
            </h3>
            <ul className="font-sub space-y-2 text-sm">
              <li>
                <Link
                  to="/"
                  className="text-gray-400 hover:text-white transition"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="text-gray-400 hover:text-white transition"
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  to="/gallery"
                  className="text-gray-400 hover:text-white transition"
                >
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  to="/about-us"
                  className="text-gray-400 hover:text-white transition"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/faq"
                  className="text-gray-400 hover:text-white transition"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-gray-400 hover:text-white transition"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-main text-base text-amber-400 mb-4">
              Our Products
            </h3>
            <ul className="font-sub space-y-2 text-sm">
              <li>
                <Link
                  to="/products?category=wooden"
                  className="text-gray-400 hover:text-white transition"
                >
                  Wooden Engravings
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=qr"
                  className="text-gray-400 hover:text-white transition"
                >
                  Wooden QR Codes
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=keyring"
                  className="text-gray-400 hover:text-white transition"
                >
                  Custom Keyrings
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=numberplate"
                  className="text-gray-400 hover:text-white transition"
                >
                  3D Number Plates
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=award"
                  className="text-gray-400 hover:text-white transition"
                >
                  Acrylic Awards
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=signboard"
                  className="text-gray-400 hover:text-white transition"
                >
                  ACP Signboards
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-main text-base text-amber-400 mb-4">
              Contact Us
            </h3>
            <ul className="font-sub space-y-3 text-sm">
              <li className="flex items-start gap-3 text-gray-400">
                <FaMapMarkerAlt className="text-green-400 mt-0.5 flex-shrink-0" />
                <span>Sitapaila, Kathmandu, Nepal</span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhone className="text-green-400" />
                <a
                  href="tel:+9779823939106"
                  className="text-gray-400 hover:text-white transition"
                >
                  +977 9823939106
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-green-400" />
                <a
                  href="mailto:radhanaart@gmail.com"
                  className="text-gray-400 hover:text-white transition"
                >
                  radhanaart@gmail.com
                </a>
              </li>
            </ul>
            <div className="mt-4 bg-gradient-to-r from-green-700 to-green-600 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <FaClock className="text-green-200" />
                <h4 className="font-sub font-semibold text-sm text-white">
                  Workshop Hours
                </h4>
              </div>
              <p className="font-sub text-sm text-green-100">
                Sun – Fri: 10:00 AM – 7:00 PM
              </p>
              <p className="font-sub text-sm text-green-200">
                Saturday:{" "}
                <span className="text-red-300 font-medium">Closed</span>
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="font-sub text-gray-500 text-sm text-center md:text-left">
            © {currentYear} Radhana Art. All rights reserved. Inspired by the
            divine love of Radha &amp; Krishna 🪈
          </p>
          <div className="flex gap-5 font-sub text-sm">
            <Link
              to="/gallery"
              className="text-gray-500 hover:text-white transition"
            >
              Gallery
            </Link>
            <Link
              to="/faq"
              className="text-gray-500 hover:text-white transition"
            >
              FAQ
            </Link>
            <Link
              to="/about-us"
              className="text-gray-500 hover:text-white transition"
            >
              About
            </Link>
            <Link
              to="/contact"
              className="text-gray-500 hover:text-white transition"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

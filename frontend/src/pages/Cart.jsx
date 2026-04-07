import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  FaTrashAlt,
  FaShoppingCart,
  FaWhatsapp,
  FaArrowLeft,
  FaArrowRight,
  FaPlus,
  FaMinus,
} from "react-icons/fa";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const navigate = useNavigate();
  const {
    cartItems,
    cartTotal,
    itemCount,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const subtotal = cartTotal;
  const vat = Math.round(subtotal * 0.13);
  const total = subtotal + vat;

  if (cartItems.length === 0) {
    return (
      <>
        <Helmet>
          <title>Cart - Radhana Art</title>
        </Helmet>
        <div className="container mx-auto px-4 md:px-8 lg:px-12 py-20">
          <div className="max-w-md mx-auto text-center">
            <div className="w-28 h-28 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 lotus-bg">
              <FaShoppingCart className="text-5xl text-gray-200" />
            </div>
            <h1 className="font-main text-2xl text-gray-800 mb-2">
              Your Cart is Empty
            </h1>
            <p className="font-sub text-gray-400 text-sm mb-7">
              Looks like you haven't added any products yet
            </p>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 bg-primary text-white font-sub font-medium px-8 py-3 rounded-xl hover:bg-secondary transition hover:shadow-lg"
            >
              <FaArrowLeft /> Browse Products
            </Link>
            <div className="mt-5">
              <a
                href="https://wa.me/9779823939106"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-green-600 font-sub text-sm hover:underline"
              >
                <FaWhatsapp /> Or order directly on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Shopping Cart - Radhana Art</title>
      </Helmet>

      <div className="container mx-auto px-4 md:px-8 lg:px-12 py-8">
        {/* Page Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
            <FaShoppingCart className="text-primary" />
          </div>
          <div>
            <h1 className="font-main text-2xl md:text-3xl text-gray-800">
              Your Cart
            </h1>
            <p className="font-sub text-xs text-gray-400 mt-0.5">
              <Link to="/" className="hover:text-primary transition">
                Home
              </Link>
              <i className="fas fa-chevron-right text-[9px] mx-1.5"></i>
              <Link to="/products" className="hover:text-primary transition">
                Products
              </Link>
              <i className="fas fa-chevron-right text-[9px] mx-1.5"></i>
              <span className="text-secondary">Cart</span>
            </p>
          </div>
          <span className="ml-2 font-sub text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
            {itemCount} {itemCount === 1 ? "item" : "items"}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            {/* Desktop Header */}
            <div className="hidden md:grid grid-cols-12 gap-4 bg-white rounded-2xl shadow-sm px-5 py-3 mb-3">
              <div className="col-span-6 font-sub text-xs text-gray-400 font-medium uppercase tracking-wider">
                Product
              </div>
              <div className="col-span-2 font-sub text-xs text-gray-400 font-medium uppercase tracking-wider text-center">
                Price
              </div>
              <div className="col-span-2 font-sub text-xs text-gray-400 font-medium uppercase tracking-wider text-center">
                Quantity
              </div>
              <div className="col-span-2 font-sub text-xs text-gray-400 font-medium uppercase tracking-wider text-right">
                Total
              </div>
            </div>

            {/* Cart Items List */}
            <div className="space-y-3">
              {cartItems.map((item, idx) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all p-4 md:p-5"
                  style={{ animationDelay: `${idx * 60}ms` }}
                >
                  <div className="grid grid-cols-12 gap-3 items-center">
                    <div className="col-span-12 md:col-span-6 flex items-center gap-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 md:w-24 md:h-24 rounded-xl object-cover shadow-sm"
                      />
                      <div className="min-w-0">
                        <h3 className="font-main text-gray-800 text-base md:text-lg truncate">
                          {item.name}
                        </h3>
                        <p className="font-sub text-xs text-gray-400 mt-0.5">
                          Custom Laser Engraved
                        </p>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="font-sub text-xs text-red-400 hover:text-red-600 transition mt-2 flex items-center gap-1"
                        >
                          <FaTrashAlt className="text-[10px]" /> Remove
                        </button>
                      </div>
                    </div>
                    <div className="col-span-4 md:col-span-2 text-center">
                      <p className="font-sub text-xs text-gray-400 md:hidden mb-0.5">
                        Price
                      </p>
                      <p className="font-sub text-secondary font-semibold text-base">
                        Rs. {item.price.toLocaleString()}
                      </p>
                    </div>
                    <div className="col-span-4 md:col-span-2 flex justify-center">
                      <div className="flex items-center border-2 border-gray-100 rounded-xl overflow-hidden bg-gray-50">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          className="w-9 h-9 flex items-center justify-center text-gray-500 hover:bg-secondary hover:text-white transition font-bold text-lg"
                        >
                          <FaMinus className="text-xs" />
                        </button>
                        <span className="w-9 text-center font-sub font-semibold text-sm text-gray-800">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="w-9 h-9 flex items-center justify-center text-gray-500 hover:bg-primary hover:text-white transition font-bold text-lg"
                        >
                          <FaPlus className="text-xs" />
                        </button>
                      </div>
                    </div>
                    <div className="col-span-4 md:col-span-2 text-right">
                      <p className="font-sub text-xs text-gray-400 md:hidden mb-0.5">
                        Total
                      </p>
                      <p className="font-sub font-bold text-gray-800 text-base">
                        Rs. {(item.price * item.quantity).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="mt-5 flex items-center justify-between">
              <Link
                to="/products"
                className="font-sub text-sm text-primary hover:text-secondary transition flex items-center gap-2 hover:gap-3"
              >
                <FaArrowLeft /> Continue Shopping
              </Link>
              <button
                onClick={clearCart}
                className="font-sub text-sm text-red-400 hover:text-red-600 transition flex items-center gap-2"
              >
                <FaTrashAlt /> Clear Cart
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-md p-6 sticky top-28">
              <h2 className="font-main text-xl text-gray-800 mb-5 pb-4 border-b border-gray-100">
                Order Summary
              </h2>

              <div className="space-y-3 mb-5">
                <div className="flex justify-between font-sub text-sm">
                  <span className="text-gray-500">
                    Subtotal ({itemCount} items)
                  </span>
                  <span className="font-medium text-gray-800">
                    Rs. {subtotal.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between font-sub text-sm">
                  <span className="text-gray-500 flex items-center gap-1">
                    Delivery{" "}
                    <span className="text-xs bg-green-100 text-green-600 px-1.5 py-0.5 rounded font-medium">
                      FREE
                    </span>
                  </span>
                  <span className="text-green-600 font-medium text-sm">
                    Rs. 0
                  </span>
                </div>
                <div className="flex justify-between font-sub text-sm">
                  <span className="text-gray-500">VAT (13%)</span>
                  <span className="font-medium text-gray-800">
                    Rs. {vat.toLocaleString()}
                  </span>
                </div>
                <div className="border-t border-gray-100 pt-3 flex justify-between">
                  <span className="font-sub font-bold text-gray-800 text-base">
                    Total
                  </span>
                  <span className="font-sub font-bold text-secondary text-xl">
                    Rs. {total.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="mb-5 p-3 bg-gray-50 rounded-xl">
                <p className="font-sub text-xs text-gray-400 font-medium mb-2 uppercase tracking-wider">
                  We Accept
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="font-sub text-xs bg-white border border-gray-200 text-gray-600 px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 shadow-sm">
                    <i className="fas fa-mobile-alt text-green-600"></i> eSewa
                  </span>
                  <span className="font-sub text-xs bg-white border border-gray-200 text-gray-600 px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 shadow-sm">
                    <i className="fas fa-wallet text-purple-600"></i> Khalti
                  </span>
                  <span className="font-sub text-xs bg-white border border-gray-200 text-gray-600 px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 shadow-sm">
                    <i className="fas fa-university text-blue-600"></i> Bank
                  </span>
                  <span className="font-sub text-xs bg-white border border-gray-200 text-gray-600 px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 shadow-sm">
                    <i className="fas fa-money-bill text-amber-600"></i> Cash
                  </span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={() => navigate("/checkout")}
                className="w-full bg-primary hover:bg-secondary text-white font-sub font-semibold py-4 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5 mb-3 text-base flex items-center justify-center gap-2"
              >
                Proceed to Checkout <FaArrowRight />
              </button>

              <a
                href="https://wa.me/9779823939106"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-green-600 hover:bg-green-700 text-white font-sub font-medium py-3 rounded-xl transition hover:shadow-lg"
              >
                <FaWhatsapp className="text-lg" /> Order via WhatsApp
              </a>

              {/* Trust Badges */}
              <div className="mt-5 grid grid-cols-3 gap-2">
                <div className="text-center">
                  <i className="fas fa-lock text-green-500 text-lg mb-1 block"></i>
                  <p className="font-sub text-[10px] text-gray-400">
                    Secure Checkout
                  </p>
                </div>
                <div className="text-center">
                  <i className="fas fa-truck-fast text-blue-500 text-lg mb-1 block"></i>
                  <p className="font-sub text-[10px] text-gray-400">
                    Fast Delivery
                  </p>
                </div>
                <div className="text-center">
                  <i className="fas fa-headset text-secondary text-lg mb-1 block"></i>
                  <p className="font-sub text-[10px] text-gray-400">
                    24/7 Support
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Cart;

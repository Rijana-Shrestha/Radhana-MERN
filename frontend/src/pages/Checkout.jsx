import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  FaArrowLeft,
  FaCheck,
  FaCloudUploadAlt,
  FaTrashAlt,
  FaLock,
  FaWhatsapp,
  FaArrowRight,
  FaMoneyBill,
  FaMobileAlt,
  FaWallet,
  FaUniversity,
} from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import toast from "react-hot-toast";

const Checkout = () => {
  const navigate = useNavigate();
  const { cartItems, cartTotal, itemCount, clearCart } = useCart();
  const { user } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");

  const [shippingData, setShippingData] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    email: user?.email || "",
    phone: user?.phone || "",
    address: user?.address?.street || "",
    city: user?.address?.city || "",
    landmark: "",
    notes: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [designFiles, setDesignFiles] = useState([]);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [errors, setErrors] = useState({});

  // Redirect if cart is empty
  useEffect(() => {
    if (cartItems.length === 0 && !showSuccess) {
      navigate("/cart");
    }
  }, [cartItems, navigate, showSuccess]);

  // Calculate totals
  const subtotal = cartTotal;
  const vat = Math.round(subtotal * 0.13);
  const total = subtotal + vat;

  // Handle shipping form changes
  const handleShippingChange = (e) => {
    const { name, value } = e.target;
    setShippingData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // Validate Step 1
  const validateStep1 = () => {
    const newErrors = {};
    if (!shippingData.firstName) newErrors.firstName = "First name is required";
    if (!shippingData.lastName) newErrors.lastName = "Last name is required";
    if (!shippingData.email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(shippingData.email))
      newErrors.email = "Email is invalid";
    if (!shippingData.phone) newErrors.phone = "Phone number is required";
    if (!shippingData.address)
      newErrors.address = "Delivery address is required";
    if (!shippingData.city) newErrors.city = "City is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle file upload
  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    const validFiles = files.filter((file) => {
      const isValidType =
        file.type.startsWith("image/") ||
        file.type === "application/pdf" ||
        file.name.endsWith(".ai") ||
        file.name.endsWith(".cdr");
      const isValidSize = file.size <= 20 * 1024 * 1024; // 20MB
      return isValidType && isValidSize;
    });

    if (validFiles.length !== files.length) {
      toast.error(
        "Some files were skipped. Only images, PDF, AI, and CDR files under 20MB are allowed.",
      );
    }

    setDesignFiles((prev) => [...prev, ...validFiles]);
  };

  const removeFile = (index) => {
    setDesignFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.currentTarget.classList.add("drag-over");
  };

  const handleDragLeave = (e) => {
    e.currentTarget.classList.remove("drag-over");
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.currentTarget.classList.remove("drag-over");
    const files = Array.from(e.dataTransfer.files);
    const validFiles = files.filter((file) => {
      return (
        file.type.startsWith("image/") ||
        file.type === "application/pdf" ||
        file.name.endsWith(".ai") ||
        file.name.endsWith(".cdr")
      );
    });
    setDesignFiles((prev) => [...prev, ...validFiles]);
  };

  // Proceed to next step
  const goToStep = (step) => {
    if (step === 2 && !validateStep1()) {
      toast.error("Please fill all shipping information");
      return;
    }
    setCurrentStep(step);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Place order
  const placeOrder = async () => {
    if (!termsAccepted) {
      toast.error("Please accept the terms and conditions");
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();

      // Shipping address
      formData.append(
        "shippingAddress",
        JSON.stringify({
          street: shippingData.address,
          city: shippingData.city,
          landmark: shippingData.landmark,
        }),
      );

      // Order items
      formData.append(
        "orderItems",
        JSON.stringify(
          cartItems.map((item) => ({
            product: item.id,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
            image: item.image,
          })),
        ),
      );

      // Order totals
      formData.append("subtotal", subtotal);
      formData.append("vat", vat);
      formData.append("total", total);

      // Payment method
      const paymentMethodMap = {
        cod: "Cash on Delivery",
        esewa: "eSewa",
        khalti: "Khalti",
        bank: "Bank Transfer",
      };
      formData.append("paymentMethod", paymentMethodMap[paymentMethod]);
      formData.append("notes", shippingData.notes);

      // User info (logged in or guest)
      if (user) {
        formData.append("user", JSON.stringify({ _id: user._id }));
      } else {
        formData.append(
          "guestInfo",
          JSON.stringify({
            firstName: shippingData.firstName,
            lastName: shippingData.lastName,
            email: shippingData.email,
            phone: shippingData.phone,
          }),
        );
      }

      // Design files
      designFiles.forEach((file) => {
        formData.append("designFiles", file);
      });

      const { data } = await axios.post("/api/orders", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (data.success) {
        setOrderNumber(data.order.orderNumber);
        setShowSuccess(true);
        clearCart();

        // Auto redirect after 5 seconds
        setTimeout(() => {
          navigate("/");
        }, 5000);
      }
    } catch (error) {
      console.error("Order error:", error);
      toast.error(
        error.response?.data?.message ||
          "Failed to place order. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  // Payment methods
  const paymentMethods = [
    {
      id: "cod",
      name: "Cash on Delivery",
      icon: FaMoneyBill,
      description: "Pay when you receive the order",
      color: "amber",
    },
    {
      id: "esewa",
      name: "eSewa",
      icon: FaMobileAlt,
      description: "Pay via eSewa wallet",
      color: "green",
    },
    {
      id: "khalti",
      name: "Khalti",
      icon: FaWallet,
      description: "Pay via Khalti wallet",
      color: "purple",
    },
    {
      id: "bank",
      name: "Bank Transfer",
      icon: FaUniversity,
      description: "Direct bank transfer",
      color: "blue",
    },
  ];

  // Success Modal Component
  const SuccessModal = () => (
    <div className="fixed inset-0 bg-black/60 z-[500] flex items-center justify-center p-4 animate-fadeInUp">
      <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-md w-full text-center">
        <div className="relative inline-block mb-6">
          <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center shadow-xl shadow-green-500/40 mx-auto">
            <svg className="w-12 h-12" viewBox="0 0 52 52" fill="none">
              <path
                className="check-path"
                d="M14 27L22 35L38 19"
                stroke="white"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="absolute inset-0 w-24 h-24 mx-auto rounded-full bg-green-400/20 animate-ping"></div>
        </div>
        <h2 className="font-main text-2xl text-gray-800 mb-2">
          Order Placed! 🎉
        </h2>
        <p className="font-sub text-gray-500 text-sm mb-2">
          Thank you! Your order has been received.
        </p>
        <p className="font-sub text-xs text-gray-400 mb-5">
          Order ID: <strong className="text-primary">{orderNumber}</strong>
        </p>
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-6 text-left">
          <p className="font-sub text-sm text-blue-700 font-semibold mb-2">
            What happens next?
          </p>
          <ol className="font-sub text-xs text-blue-600 space-y-1 list-decimal list-inside">
            <li>We'll contact you on WhatsApp within 1 hour</li>
            <li>Send your photo/design if not uploaded</li>
            <li>We send a design preview for your approval</li>
            <li>After approval we engrave and deliver in 2–3 days</li>
          </ol>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href="https://wa.me/9779823939106"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-sub font-medium px-5 py-3 rounded-xl transition flex-1"
          >
            <FaWhatsapp /> Chat on WhatsApp
          </a>
          <Link
            to="/products"
            className="flex items-center justify-center gap-2 bg-primary hover:bg-secondary text-white font-sub font-medium px-5 py-3 rounded-xl transition flex-1"
          >
            <i className="fas fa-store"></i> Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );

  // If cart is empty, show message
  if (cartItems.length === 0 && !showSuccess) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="w-28 h-28 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 lotus-bg">
          <i className="fas fa-shopping-cart text-5xl text-gray-200"></i>
        </div>
        <h2 className="font-main text-2xl text-gray-600 mb-2">
          Your cart is empty
        </h2>
        <Link to="/products" className="text-primary hover:underline">
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Checkout - Radhana Art</title>
        <meta
          name="description"
          content="Complete your order for custom laser-engraved products. Secure checkout with multiple payment options."
        />
      </Helmet>

      {/* Success Modal */}
      {showSuccess && <SuccessModal />}

      <div className="container mx-auto px-4 md:px-8 lg:px-12 py-8">
        {/* Header with Steps */}
        <div className="flex justify-between items-center mb-6">
          <Link
            to="/cart"
            className="font-sub text-sm text-gray-500 hover:text-primary transition flex items-center gap-1.5"
          >
            <FaArrowLeft className="text-xs" /> Back to Cart
          </Link>

          {/* Step Indicators - Desktop */}
          <div className="hidden md:flex items-center gap-2">
            <div
              className={`flex items-center gap-2 ${currentStep >= 1 ? "text-primary" : "text-gray-400"}`}
            >
              <div
                className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-sub font-bold text-sm transition-all ${
                  currentStep >= 1
                    ? "border-primary bg-primary text-white"
                    : "border-gray-300 bg-white text-gray-400"
                }`}
              >
                1
              </div>
              <span className="font-sub text-sm font-medium">Shipping</span>
            </div>
            <div
              className={`w-12 h-0.5 transition-all ${currentStep >= 2 ? "bg-green-500" : "bg-gray-200"}`}
            ></div>

            <div
              className={`flex items-center gap-2 ${currentStep >= 2 ? "text-primary" : "text-gray-400"}`}
            >
              <div
                className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-sub font-bold text-sm transition-all ${
                  currentStep >= 2
                    ? "border-primary bg-primary text-white"
                    : "border-gray-300 bg-white text-gray-400"
                }`}
              >
                2
              </div>
              <span className="font-sub text-sm font-medium">
                Upload & Payment
              </span>
            </div>
            <div
              className={`w-12 h-0.5 transition-all ${currentStep >= 3 ? "bg-green-500" : "bg-gray-200"}`}
            ></div>

            <div
              className={`flex items-center gap-2 ${currentStep >= 3 ? "text-primary" : "text-gray-400"}`}
            >
              <div
                className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-sub font-bold text-sm transition-all ${
                  currentStep >= 3
                    ? "border-primary bg-primary text-white"
                    : "border-gray-300 bg-white text-gray-400"
                }`}
              >
                3
              </div>
              <span className="font-sub text-sm font-medium">Review</span>
            </div>
          </div>

          {/* Total Amount */}
          <div className="text-right">
            <p className="font-sub text-xs text-gray-400">Total Amount</p>
            <p className="font-sub text-secondary font-bold text-lg">
              Rs. {total.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Form Steps */}
          <div className="lg:col-span-2 space-y-5">
            {/* STEP 1: Shipping Information */}
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div
                className={`flex items-center gap-3 px-6 py-4 border-b border-gray-100 ${currentStep === 1 ? "bg-primary/5" : "bg-gray-50"}`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-sub font-bold text-sm ${
                    currentStep > 1
                      ? "bg-green-500 text-white"
                      : "bg-primary text-white"
                  }`}
                >
                  {currentStep > 1 ? <FaCheck className="text-xs" /> : "1"}
                </div>
                <h2 className="font-main text-lg text-primary">
                  Shipping Information
                </h2>
                {currentStep > 1 && (
                  <span className="ml-auto text-green-500 text-xs">
                    Completed
                  </span>
                )}
              </div>

              {currentStep === 1 && (
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="input-label">First Name *</label>
                      <input
                        type="text"
                        name="firstName"
                        value={shippingData.firstName}
                        onChange={handleShippingChange}
                        className={`input-field ${errors.firstName ? "border-red-500" : ""}`}
                      />
                      {errors.firstName && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors.firstName}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="input-label">Last Name *</label>
                      <input
                        type="text"
                        name="lastName"
                        value={shippingData.lastName}
                        onChange={handleShippingChange}
                        className={`input-field ${errors.lastName ? "border-red-500" : ""}`}
                      />
                      {errors.lastName && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors.lastName}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="input-label">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        value={shippingData.email}
                        onChange={handleShippingChange}
                        className={`input-field ${errors.email ? "border-red-500" : ""}`}
                      />
                      {errors.email && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors.email}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="input-label">Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={shippingData.phone}
                        onChange={handleShippingChange}
                        placeholder="+977 98XXXXXXXX"
                        className={`input-field ${errors.phone ? "border-red-500" : ""}`}
                      />
                      {errors.phone && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                    <div className="md:col-span-2">
                      <label className="input-label">Delivery Address *</label>
                      <input
                        type="text"
                        name="address"
                        value={shippingData.address}
                        onChange={handleShippingChange}
                        placeholder="Street address, locality, landmark"
                        className={`input-field ${errors.address ? "border-red-500" : ""}`}
                      />
                      {errors.address && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors.address}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="input-label">City / District *</label>
                      <select
                        name="city"
                        value={shippingData.city}
                        onChange={handleShippingChange}
                        className={`input-field ${errors.city ? "border-red-500" : ""}`}
                      >
                        <option value="">Select city</option>
                        <option>Kathmandu</option>
                        <option>Lalitpur</option>
                        <option>Bhaktapur</option>
                        <option>Pokhara</option>
                        <option>Chitwan</option>
                        <option>Butwal</option>
                        <option>Other</option>
                      </select>
                      {errors.city && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors.city}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="input-label">Landmark (Optional)</label>
                      <input
                        type="text"
                        name="landmark"
                        value={shippingData.landmark}
                        onChange={handleShippingChange}
                        placeholder="Near school, temple, etc."
                        className="input-field"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="input-label">
                        Order Notes (Optional)
                      </label>
                      <textarea
                        name="notes"
                        value={shippingData.notes}
                        onChange={handleShippingChange}
                        rows="2"
                        className="input-field resize-none"
                        placeholder="Any special instructions for your order or delivery..."
                      ></textarea>
                    </div>
                  </div>
                  <button
                    onClick={() => goToStep(2)}
                    className="mt-5 w-full bg-primary hover:bg-secondary text-white font-sub font-semibold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2"
                  >
                    Continue to Upload & Payment <FaArrowRight />
                  </button>
                </div>
              )}
            </div>

            {/* STEP 2: Design Upload & Payment */}
            {currentStep >= 2 && (
              <div className="bg-white rounded-2xl shadow-sm overflow-hidden animate-fadeInUp">
                <div
                  className={`flex items-center gap-3 px-6 py-4 border-b border-gray-100 ${currentStep === 2 ? "bg-primary/5" : "bg-gray-50"}`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-sub font-bold text-sm ${
                      currentStep > 2
                        ? "bg-green-500 text-white"
                        : "bg-primary text-white"
                    }`}
                  >
                    {currentStep > 2 ? <FaCheck className="text-xs" /> : "2"}
                  </div>
                  <h2 className="font-main text-lg text-primary">
                    Design Upload &amp; Payment
                  </h2>
                  {currentStep > 2 && (
                    <span className="ml-auto text-green-500 text-xs">
                      Completed
                    </span>
                  )}
                </div>

                {currentStep === 2 && (
                  <div className="p-6">
                    {/* File Upload Section */}
                    <div className="mb-6">
                      <h3 className="font-main text-base text-primary mb-1">
                        Upload Your Photo/Design
                      </h3>
                      <p className="font-sub text-xs text-gray-400 mb-4">
                        We'll send you a design preview before crafting. You can
                        also send via WhatsApp later.
                      </p>

                      <div
                        className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center cursor-pointer hover:border-primary hover:bg-blue-50 transition-all"
                        onClick={() =>
                          document.getElementById("fileInput").click()
                        }
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                      >
                        <FaCloudUploadAlt className="text-4xl text-gray-300 mb-3 mx-auto" />
                        <p className="font-sub text-gray-500 text-sm font-medium">
                          Click to upload or drag &amp; drop
                        </p>
                        <p className="font-sub text-gray-400 text-xs mt-1">
                          JPG, PNG, PDF, AI, CDR — up to 20MB
                        </p>
                        <input
                          type="file"
                          id="fileInput"
                          className="hidden"
                          multiple
                          accept="image/*,.pdf,.ai,.cdr"
                          onChange={handleFileUpload}
                        />
                      </div>

                      {designFiles.length > 0 && (
                        <div className="mt-3 space-y-2">
                          {designFiles.map((file, idx) => (
                            <div
                              key={idx}
                              className="flex items-center gap-3 bg-green-50 border border-green-100 rounded-xl px-3 py-2.5"
                            >
                              <i className="fas fa-file-image text-green-500"></i>
                              <div className="flex-1 min-w-0">
                                <p className="font-sub text-sm text-green-700 font-medium truncate">
                                  {file.name}
                                </p>
                                <p className="font-sub text-xs text-green-500">
                                  {(file.size / 1024).toFixed(1)} KB — Ready
                                </p>
                              </div>
                              <button
                                onClick={() => removeFile(idx)}
                                className="text-red-400 hover:text-red-600 transition"
                              >
                                <FaTrashAlt />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Payment Methods */}
                    <div>
                      <h3 className="font-main text-base text-primary mb-1">
                        Payment Method
                      </h3>
                      <p className="font-sub text-xs text-gray-400 mb-4">
                        Choose how you'd like to pay for your order
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {paymentMethods.map((method) => (
                          <div
                            key={method.id}
                            onClick={() => setPaymentMethod(method.id)}
                            className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
                              paymentMethod === method.id
                                ? "border-primary bg-blue-50"
                                : "border-gray-200 hover:border-primary"
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <input
                                type="radio"
                                name="payment"
                                checked={paymentMethod === method.id}
                                onChange={() => setPaymentMethod(method.id)}
                                className="text-primary w-4 h-4"
                              />
                              <div
                                className={`w-10 h-10 bg-${method.color}-50 border border-${method.color}-200 rounded-xl flex items-center justify-center flex-shrink-0`}
                              >
                                <method.icon
                                  className={`text-${method.color}-600 text-lg`}
                                />
                              </div>
                              <div>
                                <p className="font-sub font-semibold text-sm text-gray-800">
                                  {method.name}
                                </p>
                                <p className="font-sub text-xs text-gray-400">
                                  {method.description}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => goToStep(3)}
                      className="mt-6 w-full bg-primary hover:bg-secondary text-white font-sub font-semibold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2"
                    >
                      Continue to Review <FaArrowRight />
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* STEP 3: Review Order */}
            {currentStep >= 3 && (
              <div className="bg-white rounded-2xl shadow-sm overflow-hidden animate-fadeInUp">
                <div className="flex items-center gap-3 px-6 py-4 border-b border-gray-100 bg-primary/5">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-sub font-bold text-sm">
                    3
                  </div>
                  <h2 className="font-main text-lg text-primary">
                    Review Your Order
                  </h2>
                </div>

                <div className="p-6">
                  {/* Shipping Summary */}
                  <div className="bg-gray-50 rounded-xl p-4 mb-5">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="font-sub font-semibold text-gray-700 text-sm flex items-center gap-2">
                        <i className="fas fa-map-marker-alt text-primary"></i>{" "}
                        Shipping To
                      </h3>
                      <button
                        onClick={() => goToStep(1)}
                        className="font-sub text-xs text-primary hover:text-secondary transition"
                      >
                        Edit
                      </button>
                    </div>
                    <div className="font-sub text-sm text-gray-600">
                      <p>
                        <strong>
                          {shippingData.firstName} {shippingData.lastName}
                        </strong>
                      </p>
                      <p>
                        {shippingData.address}, {shippingData.city}
                      </p>
                      {shippingData.landmark && (
                        <p>Landmark: {shippingData.landmark}</p>
                      )}
                      <p>
                        {shippingData.phone} · {shippingData.email}
                      </p>
                      {shippingData.notes && (
                        <p className="text-xs text-gray-500 mt-1">
                          Note: {shippingData.notes}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Payment Summary */}
                  <div className="bg-gray-50 rounded-xl p-4 mb-5">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="font-sub font-semibold text-gray-700 text-sm flex items-center gap-2">
                        <i className="fas fa-credit-card text-primary"></i>{" "}
                        Payment Method
                      </h3>
                      <button
                        onClick={() => goToStep(2)}
                        className="font-sub text-xs text-primary hover:text-secondary transition"
                      >
                        Edit
                      </button>
                    </div>
                    <p className="font-sub text-sm text-gray-600 font-medium">
                      {paymentMethods.find((m) => m.id === paymentMethod)?.name}
                    </p>
                  </div>

                  {/* Order Items Summary */}
                  <div className="mb-5">
                    <h3 className="font-sub font-semibold text-gray-700 text-sm flex items-center gap-2 mb-3">
                      <i className="fas fa-box text-primary"></i> Order Items (
                      {itemCount})
                    </h3>
                    <div className="space-y-3">
                      {cartItems.map((item) => (
                        <div
                          key={item.id}
                          className="flex gap-3 items-center bg-gray-50 rounded-xl p-3"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-12 h-12 rounded-lg object-cover"
                          />
                          <div className="flex-1">
                            <p className="font-main text-sm text-gray-800">
                              {item.name}
                            </p>
                            <p className="font-sub text-xs text-gray-400">
                              Qty: {item.quantity}
                            </p>
                          </div>
                          <p className="font-sub text-sm font-semibold text-secondary">
                            Rs. {(item.price * item.quantity).toLocaleString()}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Design Files Summary */}
                  {designFiles.length > 0 && (
                    <div className="mb-5">
                      <h3 className="font-sub font-semibold text-gray-700 text-sm flex items-center gap-2 mb-2">
                        <i className="fas fa-file-image text-primary"></i>{" "}
                        Uploaded Files ({designFiles.length})
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {designFiles.map((file, idx) => (
                          <span
                            key={idx}
                            className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full"
                          >
                            {file.name.length > 30
                              ? file.name.substring(0, 27) + "..."
                              : file.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Terms & Conditions */}
                  <label className="flex items-start gap-3 cursor-pointer mb-5">
                    <input
                      type="checkbox"
                      checked={termsAccepted}
                      onChange={(e) => setTermsAccepted(e.target.checked)}
                      className="w-4 h-4 mt-0.5 rounded text-primary focus:ring-primary"
                    />
                    <span className="font-sub text-sm text-gray-600">
                      I agree to the{" "}
                      <a href="#" className="text-primary hover:underline">
                        Terms of Service
                      </a>{" "}
                      and
                      <a href="#" className="text-primary hover:underline">
                        {" "}
                        Privacy Policy
                      </a>
                      . I confirm the order details are correct.
                    </span>
                  </label>

                  {/* Place Order Button */}
                  <button
                    onClick={placeOrder}
                    disabled={loading || !termsAccepted}
                    className="w-full bg-gradient-to-r from-primary to-blue-600 text-white font-sub font-bold py-4 rounded-xl transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 flex items-center justify-center gap-2 text-base disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {loading ? (
                      <>
                        <i className="fas fa-spinner fa-spin"></i> Processing...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-check-circle"></i> Place Order
                      </>
                    )}
                  </button>

                  <p className="font-sub text-xs text-gray-400 text-center mt-3">
                    <FaLock className="inline text-green-500 mr-1" />
                    Your order is 100% secure
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-md p-6 sticky top-28">
              <h2 className="font-main text-xl text-gray-800 mb-5 pb-4 border-b border-gray-100">
                Order Summary
              </h2>

              {/* Items List */}
              <div className="space-y-3 mb-5 max-h-72 overflow-y-auto">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-3 items-center">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-14 h-14 rounded-xl object-cover flex-shrink-0 shadow-sm"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-main text-sm text-gray-800 truncate">
                        {item.name}
                      </p>
                      <p className="font-sub text-xs text-gray-400">
                        Qty: {item.quantity} × Rs. {item.price.toLocaleString()}
                      </p>
                    </div>
                    <p className="font-sub text-sm font-semibold text-secondary flex-shrink-0">
                      Rs. {(item.price * item.quantity).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="border-t border-gray-100 pt-4 space-y-2.5">
                <div className="flex justify-between font-sub text-sm">
                  <span className="text-gray-500">
                    Subtotal ({itemCount} items)
                  </span>
                  <span className="font-medium text-gray-800">
                    Rs. {subtotal.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between font-sub text-sm">
                  <span className="text-gray-500">Delivery</span>
                  <span className="text-green-600 font-medium">Free</span>
                </div>
                <div className="flex justify-between font-sub text-sm">
                  <span className="text-gray-500">VAT (13%)</span>
                  <span className="font-medium text-gray-800">
                    Rs. {vat.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between font-sub font-bold text-base border-t border-gray-100 pt-2.5 mt-1">
                  <span className="text-gray-800">Total</span>
                  <span className="text-secondary text-xl">
                    Rs. {total.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Security Badges */}
              <div className="mt-5 pt-4 border-t border-gray-100 space-y-2.5">
                <div className="flex items-center gap-2 font-sub text-xs text-gray-500">
                  <i className="fas fa-shield-alt text-green-500 w-4"></i> SSL
                  Secured Checkout
                </div>
                <div className="flex items-center gap-2 font-sub text-xs text-gray-500">
                  <i className="fas fa-truck-fast text-blue-500 w-4"></i> Free
                  delivery within Kathmandu
                </div>
                <div className="flex items-center gap-2 font-sub text-xs text-gray-500">
                  <i className="fas fa-eye text-amber-500 w-4"></i> Design
                  preview before crafting
                </div>
                <div className="flex items-center gap-2 font-sub text-xs text-gray-500">
                  <i className="fas fa-headset text-secondary w-4"></i> WhatsApp
                  support throughout
                </div>
              </div>

              {/* WhatsApp Support */}
              <div className="mt-5 pt-4 border-t border-gray-100">
                <p className="font-sub text-xs text-gray-400 text-center">
                  Need help?
                </p>
                <a
                  href="https://wa.me/9779823939106"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 mt-2 text-green-600 font-sub text-sm font-medium hover:underline"
                >
                  <FaWhatsapp className="text-lg" /> Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Styles for animations */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.4s ease forwards;
        }
        @keyframes checkAnim {
          to {
            stroke-dashoffset: 0;
          }
        }
        .check-path {
          stroke-dasharray: 100;
          stroke-dashoffset: 100;
          animation: checkAnim 0.7s 0.3s ease forwards;
        }
        .drag-over {
          border-color: #145faf !important;
          background: #f0f7ff !important;
        }
        .input-label {
          font-family: "Poppins", sans-serif;
          font-size: 12px;
          font-weight: 500;
          color: #6b7280;
          display: block;
          margin-bottom: 6px;
        }
        .input-field {
          font-family: "Poppins", sans-serif;
          width: 100%;
          padding: 12px 16px;
          border: 2px solid #f3f4f6;
          background: #f9fafb;
          border-radius: 12px;
          font-size: 14px;
          outline: none;
          transition:
            border-color 0.2s,
            background 0.2s;
        }
        .input-field:focus {
          border-color: #145faf;
          background: #fff;
        }
        .lotus-bg {
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80'%3E%3Ccircle cx='40' cy='40' r='30' fill='none' stroke='%23145faf' stroke-opacity='.04' stroke-width='2'/%3E%3C/svg%3E");
        }
      `}</style>
    </>
  );
};

export default Checkout;

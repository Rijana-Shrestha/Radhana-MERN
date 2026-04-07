import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaArrowLeft,
} from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [passwordStrength, setPasswordStrength] = useState({
    score: 0,
    label: "Enter a password",
    color: "rgba(255,255,255,.3)",
  });

  const checkPasswordStrength = (password) => {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    const colors = ["#ef4444", "#f97316", "#eab308", "#22c55e"];
    const labels = ["Too weak", "Weak", "Good", "Strong"];
    setPasswordStrength({
      score,
      label: password
        ? labels[score - 1] || "Enter a password"
        : "Enter a password",
      color: score > 0 ? colors[score - 1] : "rgba(255,255,255,.3)",
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name === "password") checkPasswordStrength(value);
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.firstName) newErrors.firstName = "First name is required";
    if (!formData.lastName) newErrors.lastName = "Last name is required";
    if (!formData.email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Email is invalid";
    if (!formData.phone) newErrors.phone = "Phone number is required";
    else if (!/^(\+977)?[9][6-9]\d{8}$/.test(formData.phone))
      newErrors.phone = "Enter a valid Nepali phone number";
    if (!formData.password) newErrors.password = "Password is required";
    else if (formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    const { confirmPassword, ...registerData } = formData;
    const success = await register(registerData);
    setLoading(false);

    if (success) {
      navigate("/");
    }
  };

  return (
    <>
      <Helmet>
        <title>Register - Radhana Art</title>
      </Helmet>

      <div
        className="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #1a0a2e 0%, #0f1f3d 50%, #0a0f1e 100%)",
        }}
      >
        {/* Floating Decorations */}
        <div className="absolute top-10 right-10 text-[200px] text-white/5 font-main animate-float">
          ॐ
        </div>
        <div
          className="absolute bottom-20 left-10 text-[100px] text-white/5 animate-float"
          style={{ animationDelay: "1s" }}
        >
          🪷
        </div>
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full blur-3xl bg-secondary/12"></div>
          <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full blur-3xl bg-primary/12"></div>
        </div>

        <div className="w-full max-w-lg relative z-10">
          {/* Logo */}
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex flex-col items-center gap-3">
              <div className="w-[72px] h-[72px] bg-gradient-to-br from-secondary to-pink-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-secondary/30 animate-float">
                <span className="text-white font-bold font-main text-3xl">
                  RA
                </span>
              </div>
              <div>
                <h1 className="font-main text-white text-2xl font-bold">
                  Radhana Art
                </h1>
                <p className="font-sub text-white/40 text-xs mt-0.5">
                  Laser Engraving · Kathmandu
                </p>
              </div>
            </Link>
          </div>

          {/* Register Card */}
          <div
            className="rounded-2xl p-8 backdrop-blur-2xl"
            style={{
              background: "rgba(255, 255, 255, 0.06)",
              border: "1.5px solid rgba(255, 255, 255, 0.1)",
            }}
          >
            <h2 className="font-main text-white text-2xl font-semibold text-center mb-1">
              Create Your Account
            </h2>
            <p className="font-sub text-white/40 text-sm text-center mb-7">
              Join thousands of happy customers
            </p>

            <form onSubmit={handleSubmit}>
              {/* Name Fields */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="relative">
                  <FaUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30 text-sm" />
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="First name"
                    className={`w-full bg-white/10 border-2 rounded-xl py-3 pl-11 pr-4 text-white placeholder-white/30 font-sub text-sm outline-none transition-all ${errors.firstName ? "border-red-500" : "border-white/20 focus:border-secondary"}`}
                  />
                </div>
                <div className="relative">
                  <FaUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30 text-sm" />
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Last name"
                    className={`w-full bg-white/10 border-2 rounded-xl py-3 pl-11 pr-4 text-white placeholder-white/30 font-sub text-sm outline-none transition-all ${errors.lastName ? "border-red-500" : "border-white/20 focus:border-secondary"}`}
                  />
                </div>
              </div>
              {(errors.firstName || errors.lastName) && (
                <p className="font-sub text-red-400 text-xs -mt-2 mb-3">
                  {errors.firstName || errors.lastName}
                </p>
              )}

              {/* Email */}
              <div className="relative mb-4">
                <FaEnvelope className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30 text-sm" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email address"
                  className={`w-full bg-white/10 border-2 rounded-xl py-3 pl-11 pr-4 text-white placeholder-white/30 font-sub text-sm outline-none transition-all ${errors.email ? "border-red-500" : "border-white/20 focus:border-secondary"}`}
                />
                {errors.email && (
                  <p className="font-sub text-red-400 text-xs mt-1.5">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Phone */}
              <div className="relative mb-4">
                <FaPhone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30 text-sm" />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone (+977 98XXXXXXXX)"
                  className={`w-full bg-white/10 border-2 rounded-xl py-3 pl-11 pr-4 text-white placeholder-white/30 font-sub text-sm outline-none transition-all ${errors.phone ? "border-red-500" : "border-white/20 focus:border-secondary"}`}
                />
                {errors.phone && (
                  <p className="font-sub text-red-400 text-xs mt-1.5">
                    {errors.phone}
                  </p>
                )}
              </div>

              {/* Password */}
              <div className="relative mb-2">
                <FaLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30 text-sm" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create password (min 8 chars)"
                  className={`w-full bg-white/10 border-2 rounded-xl py-3 pl-11 pr-11 text-white placeholder-white/30 font-sub text-sm outline-none transition-all ${errors.password ? "border-red-500" : "border-white/20 focus:border-secondary"}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/70 transition"
                >
                  {showPassword ? (
                    <FaEyeSlash className="text-sm" />
                  ) : (
                    <FaEye className="text-sm" />
                  )}
                </button>
              </div>

              {/* Password Strength Indicator */}
              <div className="flex gap-1.5 mb-1">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="flex-1 h-1 rounded-full transition-all"
                    style={{
                      background:
                        i < passwordStrength.score
                          ? passwordStrength.color
                          : "rgba(255,255,255,.1)",
                    }}
                  ></div>
                ))}
              </div>
              <p
                className="font-sub text-xs mb-4"
                style={{ color: passwordStrength.color }}
              >
                {passwordStrength.label}
              </p>

              {/* Confirm Password */}
              <div className="relative mb-4">
                <FaLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30 text-sm" />
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm password"
                  className={`w-full bg-white/10 border-2 rounded-xl py-3 pl-11 pr-11 text-white placeholder-white/30 font-sub text-sm outline-none transition-all ${errors.confirmPassword ? "border-red-500" : "border-white/20 focus:border-secondary"}`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/70 transition"
                >
                  {showConfirmPassword ? (
                    <FaEyeSlash className="text-sm" />
                  ) : (
                    <FaEye className="text-sm" />
                  )}
                </button>
                {errors.confirmPassword && (
                  <p className="font-sub text-red-400 text-xs mt-1.5">
                    {errors.confirmPassword}
                  </p>
                )}
              </div>

              {/* Terms */}
              <label className="flex items-start gap-3 cursor-pointer mb-6">
                <input
                  type="checkbox"
                  className="w-4 h-4 mt-0.5 rounded text-secondary focus:ring-secondary"
                  style={{
                    background: "rgba(255,255,255,.1)",
                    borderColor: "rgba(255,255,255,.3)",
                  }}
                />
                <span className="font-sub text-white/50 text-sm leading-relaxed">
                  I agree to the{" "}
                  <a
                    href="#"
                    className="text-secondary hover:text-pink-300 transition"
                  >
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a
                    href="#"
                    className="text-secondary hover:text-pink-300 transition"
                  >
                    Privacy Policy
                  </a>
                </span>
              </label>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-secondary to-pink-600 hover:from-secondary/90 hover:to-pink-700 text-white font-sub font-semibold py-3.5 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-secondary/40 hover:-translate-y-0.5 flex items-center justify-center gap-2 mb-5"
              >
                {loading ? (
                  <i className="fas fa-spinner fa-spin"></i>
                ) : (
                  <>
                    <span>Create Account</span>
                    <i className="fas fa-arrow-right text-sm"></i>
                  </>
                )}
              </button>

              {/* Divider */}
              <div className="flex items-center gap-3 mb-5">
                <div className="flex-1 h-px bg-white/10"></div>
                <span className="font-sub text-white/30 text-xs uppercase tracking-wider">
                  or sign up with
                </span>
                <div className="flex-1 h-px bg-white/10"></div>
              </div>

              {/* Social Signup */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <button
                  type="button"
                  className="flex items-center justify-center gap-2 bg-white/10 border border-white/20 rounded-xl py-3 text-white font-sub text-sm hover:bg-white/20 transition"
                >
                  <img
                    src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                    className="w-4 h-4"
                    alt="Google"
                  />{" "}
                  Google
                </button>
                <button
                  type="button"
                  className="flex items-center justify-center gap-2 bg-white/10 border border-white/20 rounded-xl py-3 text-white font-sub text-sm hover:bg-white/20 transition"
                >
                  <i className="fab fa-facebook-f text-blue-400"></i> Facebook
                </button>
              </div>

              <p className="font-sub text-white/40 text-sm text-center">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="text-primary hover:text-blue-300 font-semibold transition ml-1"
                >
                  Sign in here
                </Link>
              </p>
            </form>
          </div>

          <p className="text-center mt-5">
            <Link
              to="/"
              className="font-sub text-white/25 text-xs hover:text-white/50 transition"
            >
              <FaArrowLeft className="inline mr-1 text-[10px]" /> Back to Home
            </Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default Register;

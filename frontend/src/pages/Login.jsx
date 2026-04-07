import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaArrowLeft,
} from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = "Email is invalid";
    if (!password) newErrors.password = "Password is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    const success = await login(email, password);
    setLoading(false);

    if (success) {
      navigate("/");
    }
  };

  return (
    <>
      <Helmet>
        <title>Login - Radhana Art</title>
      </Helmet>

      <div
        className="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #0a0f1e 0%, #0f1f3d 40%, #1a0a2e 100%)",
        }}
      >
        {/* Floating Decorations */}
        <div className="absolute top-10 left-10 text-[200px] text-white/5 font-main animate-float">
          ॐ
        </div>
        <div
          className="absolute bottom-20 right-20 text-[120px] text-white/5 font-main animate-float"
          style={{ animationDelay: "1.5s" }}
        >
          ॐ
        </div>
        <div
          className="absolute top-1/2 right-10 text-[80px] text-white/5 animate-float"
          style={{ animationDelay: "0.7s" }}
        >
          🪷
        </div>
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full blur-3xl bg-primary/15"></div>
          <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full blur-3xl bg-secondary/12"></div>
        </div>

        <div className="w-full max-w-md relative z-10">
          {/* Logo */}
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex flex-col items-center gap-3">
              <div className="w-[72px] h-[72px] bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center shadow-2xl shadow-primary/30 animate-float">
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

          {/* Login Card */}
          <div
            className="rounded-2xl p-8 backdrop-blur-2xl"
            style={{
              background: "rgba(255, 255, 255, 0.06)",
              border: "1.5px solid rgba(255, 255, 255, 0.1)",
            }}
          >
            <h2 className="font-main text-white text-2xl font-semibold text-center mb-1">
              Welcome Back
            </h2>
            <p className="font-sub text-white/40 text-sm text-center mb-7">
              Sign in to your Radhana Art account
            </p>

            <form onSubmit={handleSubmit}>
              {/* Email */}
              <div className="relative mb-4">
                <FaEnvelope className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30 text-sm" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className={`w-full bg-white/10 border-2 rounded-xl py-3.5 pl-11 pr-4 text-white placeholder-white/30 font-sub text-sm outline-none transition-all ${errors.email ? "border-red-500" : "border-white/20 focus:border-primary"}`}
                />
                {errors.email && (
                  <p className="font-sub text-red-400 text-xs mt-1.5">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Password */}
              <div className="relative mb-4">
                <FaLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30 text-sm" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className={`w-full bg-white/10 border-2 rounded-xl py-3.5 pl-11 pr-11 text-white placeholder-white/30 font-sub text-sm outline-none transition-all ${errors.password ? "border-red-500" : "border-white/20 focus:border-primary"}`}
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
                {errors.password && (
                  <p className="font-sub text-red-400 text-xs mt-1.5">
                    {errors.password}
                  </p>
                )}
              </div>

              {/* Remember & Forgot */}
              <div className="flex justify-between items-center mb-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-white/20 bg-white/10 text-primary"
                  />
                  <span className="font-sub text-white/50 text-sm">
                    Remember me
                  </span>
                </label>
                <a
                  href="/forgot-password"
                  className="font-sub text-sm text-primary hover:text-blue-300 transition"
                >
                  Forgot password?
                </a>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-700 text-white font-sub font-semibold py-3.5 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-primary/40 hover:-translate-y-0.5 flex items-center justify-center gap-2 mb-5"
              >
                {loading ? (
                  <i className="fas fa-spinner fa-spin"></i>
                ) : (
                  <>
                    <span>Sign In</span>
                    <i className="fas fa-arrow-right text-sm"></i>
                  </>
                )}
              </button>

              {/* Divider */}
              <div className="flex items-center gap-3 mb-5">
                <div className="flex-1 h-px bg-white/10"></div>
                <span className="font-sub text-white/30 text-xs uppercase tracking-wider">
                  or continue with
                </span>
                <div className="flex-1 h-px bg-white/10"></div>
              </div>

              {/* Social Login */}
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
                Don't have an account?{" "}
                <Link
                  to="/register"
                  className="text-secondary hover:text-pink-300 font-semibold transition ml-1"
                >
                  Create one free
                </Link>
              </p>
            </form>
          </div>

          {/* Admin Link & Back to Home */}
          <div className="text-center mt-5">
            <Link
              to="/admin"
              className="font-sub text-white/25 text-xs hover:text-white/50 transition flex items-center justify-center gap-1.5"
            >
              <i className="fas fa-lock text-[10px]"></i> Admin Dashboard
            </Link>
          </div>
          <p className="text-center mt-4">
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

export default Login;

import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  FaWhatsapp,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaPaperPlane,
  FaLock,
  FaStar,
} from "react-icons/fa";
import axios from "axios";
import toast from "react-hot-toast";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await axios.post("/api/contact", formData);
      if (data.success) {
        setShowSuccess(true);
        setFormData({
          name: "",
          phone: "",
          email: "",
          subject: "",
          message: "",
        });
        setTimeout(() => setShowSuccess(false), 5000);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to send message");
    } finally {
      setLoading(false);
    }
  };

  const contactMethods = [
    {
      icon: FaWhatsapp,
      title: "WhatsApp",
      value: "+977 9823939106",
      link: "https://wa.me/9779823939106",
      color: "green",
      bgColor: "bg-green-50",
      textColor: "text-green-600",
    },
    {
      icon: FaPhone,
      title: "Call Us",
      value: "+977 9823939106",
      link: "tel:+9779823939106",
      color: "blue",
      bgColor: "bg-blue-50",
      textColor: "text-primary",
    },
    {
      icon: FaEnvelope,
      title: "Email",
      value: "radhanaart@gmail.com",
      link: "mailto:radhanaart@gmail.com",
      color: "pink",
      bgColor: "bg-pink-50",
      textColor: "text-secondary",
    },
    {
      icon: FaMapMarkerAlt,
      title: "Visit Us",
      value: "Sitapaila, Kathmandu",
      link: "#",
      color: "amber",
      bgColor: "bg-amber-50",
      textColor: "text-amber-600",
    },
  ];

  const socialLinks = [
    {
      icon: FaFacebookF,
      link: "#",
      bgColor: "bg-blue-600",
      hoverBg: "hover:bg-blue-700",
    },
    {
      icon: FaInstagram,
      link: "#",
      bgColor: "bg-gradient-to-br from-purple-600 to-pink-500",
      hoverBg: "hover:opacity-80",
    },
    {
      icon: FaYoutube,
      link: "#",
      bgColor: "bg-red-600",
      hoverBg: "hover:bg-red-700",
    },
    {
      icon: FaWhatsapp,
      link: "https://wa.me/9779823939106",
      bgColor: "bg-green-600",
      hoverBg: "hover:bg-green-700",
    },
  ];

  return (
    <>
      <Helmet>
        <title>Contact Us - Radhana Art</title>
        <meta
          name="description"
          content="Get in touch with Radhana Art for custom laser engraving orders, quotes, or inquiries. We're here to help bring your ideas to life."
        />
      </Helmet>

      {/* Success Modal */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/60 z-[200] flex items-center justify-center p-4 animate-fadeInUp">
          <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-sm w-full text-center">
            <div className="relative inline-block mb-5">
              <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center shadow-xl shadow-green-500/40 mx-auto">
                <svg className="w-10 h-10" viewBox="0 0 52 52" fill="none">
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
              <div className="absolute inset-0 w-20 h-20 mx-auto rounded-full bg-green-400/20 animate-ping"></div>
            </div>
            <h3 className="font-main text-xl text-gray-800 mb-2">
              Message Sent! 🎉
            </h3>
            <p className="font-sub text-gray-500 text-sm mb-5">
              Thank you for reaching out. We'll get back to you within 2 hours
              on WhatsApp.
            </p>
            <button
              onClick={() => setShowSuccess(false)}
              className="w-full bg-primary hover:bg-secondary text-white font-sub font-semibold py-3 rounded-xl transition"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section
        className="py-12 md:py-16 px-6 md:px-8 lg:px-12 lotus-bg relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #f0f7ff, #fff, #fff5f8)",
        }}
      >
        <div className="container mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary border border-secondary/20 rounded-full px-4 py-1.5 text-sm font-sub font-medium mb-4">
            <FaEnvelope className="text-xs" /> Get In Touch
          </div>
          <h1 className="font-main text-3xl md:text-4xl lg:text-5xl text-gray-800 mb-3">
            Contact Us
          </h1>
          <p className="font-sub text-gray-400 text-[15px] max-w-xl mx-auto mb-4">
            We'd love to hear from you. Reach out for custom orders, quotes, or
            just to say hello!
          </p>
          <div className="flex items-center justify-center gap-2 font-sub text-sm text-gray-400">
            <Link to="/" className="hover:text-primary transition">
              Home
            </Link>
            <i className="fas fa-chevron-right text-[9px]"></i>
            <span className="text-secondary font-medium">Contact Us</span>
          </div>
        </div>
      </section>

      {/* Quick Contact Cards */}
      <section className="py-10 px-6 md:px-8 lg:px-12 bg-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {contactMethods.map((method, idx) => (
              <a
                key={idx}
                href={method.link}
                target={method.link.startsWith("http") ? "_blank" : undefined}
                rel={
                  method.link.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className={`${method.bgColor} border border-${method.color}-100 rounded-2xl p-5 text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-1`}
              >
                <div
                  className={`w-14 h-14 ${method.textColor.replace("text", "bg")}/20 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg`}
                >
                  <method.icon className={`${method.textColor} text-2xl`} />
                </div>
                <h3 className="font-main text-gray-800 text-base mb-1">
                  {method.title}
                </h3>
                <p
                  className={`font-sub ${method.textColor} text-sm font-semibold`}
                >
                  {method.value}
                </p>
                <p className="font-sub text-gray-400 text-xs mt-1">
                  {method.title === "WhatsApp"
                    ? "Fastest response"
                    : method.title === "Call Us"
                      ? "Sun–Fri 10AM–7PM"
                      : method.title === "Email"
                        ? "Reply within 24hrs"
                        : "Nepal"}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Main Contact Form */}
      <section className="py-12 md:py-16 px-6 md:px-8 lg:px-12 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Contact Form */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-2xl shadow-md p-7 md:p-9">
                <h2 className="font-main text-2xl text-primary mb-2">
                  Send Us a Message
                </h2>
                <p className="font-sub text-gray-400 text-sm mb-6">
                  Fill in the form and we'll reply within 2 hours on WhatsApp
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-sub text-xs text-gray-500 font-semibold uppercase tracking-wider block mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Ramesh Shrestha"
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="font-sub text-xs text-gray-500 font-semibold uppercase tracking-wider block mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        placeholder="+977 98XXXXXXXX"
                        className="input-field"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="font-sub text-xs text-gray-500 font-semibold uppercase tracking-wider block mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="font-sub text-xs text-gray-500 font-semibold uppercase tracking-wider block mb-1.5">
                      Subject *
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="input-field"
                    >
                      <option value="">Select a subject...</option>
                      <option>Custom Order Inquiry</option>
                      <option>Request a Price Quote</option>
                      <option>Bulk Order Discount</option>
                      <option>Product Information</option>
                      <option>Delivery &amp; Shipping</option>
                      <option>Order Status</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-sub text-xs text-gray-500 font-semibold uppercase tracking-wider block mb-1.5">
                      Your Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="5"
                      required
                      placeholder="Describe your requirements — product type, size, quantity, material, design idea..."
                      className="input-field resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-primary hover:bg-secondary text-white font-sub font-bold py-4 rounded-xl transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 flex items-center justify-center gap-2 text-base disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <i className="fas fa-spinner fa-spin"></i>
                    ) : (
                      <FaPaperPlane />
                    )}
                    {loading ? "Sending..." : "Send Message"}
                  </button>

                  <div className="flex items-center justify-center gap-6 pt-2">
                    <div className="flex items-center gap-2 font-sub text-xs text-gray-400">
                      <FaLock className="text-green-500" /> Secure &amp; Private
                    </div>
                    <div className="flex items-center gap-2 font-sub text-xs text-gray-400">
                      <FaClock className="text-primary" /> Reply in 2 Hours
                    </div>
                    <div className="flex items-center gap-2 font-sub text-xs text-gray-400">
                      <FaStar className="text-amber-400" /> 5★ Service
                    </div>
                  </div>
                </form>
              </div>
            </div>

            {/* Right Side Info */}
            <div className="lg:col-span-2 space-y-5">
              {/* Map */}
              <div className="bg-white rounded-2xl shadow-md overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3357.464287565167!2d85.27250087546747!3d27.709986376181067!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb17003c61bb55%3A0xfcec99432a89400f!2sRadhana%20Art!5e1!3m2!1sen!2snp!4v1767110726871!5m2!1sen!2snp"
                  width="100%"
                  height="240"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  title="Radhana Art Location"
                ></iframe>
                <div className="p-4">
                  <p className="font-sub text-sm text-gray-700 font-semibold flex items-center gap-2">
                    <FaMapMarkerAlt className="text-secondary" /> Radhana Art
                    Workshop
                  </p>
                  <p className="font-sub text-xs text-gray-400 mt-0.5 ml-5">
                    Sitapaila, Kathmandu, Nepal
                  </p>
                </div>
              </div>

              {/* Workshop Hours */}
              <div className="bg-gradient-to-br from-amber-50 to-amber-100 border border-amber-200 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center">
                    <FaClock className="text-white" />
                  </div>
                  <h3 className="font-main text-lg text-gray-800">
                    Workshop Hours
                  </h3>
                </div>
                <div className="space-y-3 font-sub">
                  <div className="flex justify-between items-center py-2 border-b border-amber-200/50">
                    <span className="text-gray-600 text-sm font-medium">
                      Sunday – Friday
                    </span>
                    <span className="text-gray-800 text-sm font-bold bg-white px-2.5 py-1 rounded-lg shadow-sm">
                      10:00 AM – 7:00 PM
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-gray-600 text-sm font-medium">
                      Saturday
                    </span>
                    <span className="text-red-500 text-sm font-bold bg-white px-2.5 py-1 rounded-lg shadow-sm">
                      Closed
                    </span>
                  </div>
                </div>
                <p className="font-sub text-xs text-amber-700/70 mt-4 italic flex items-start gap-2">
                  <i className="fas fa-info-circle mt-0.5 flex-shrink-0"></i>{" "}
                  Call ahead for large orders or custom design consultations
                </p>
              </div>

              {/* Social Media */}
              <div className="bg-white rounded-2xl shadow-md p-6 text-center">
                <h3 className="font-main text-lg text-primary mb-2">
                  Follow Us
                </h3>
                <p className="font-sub text-gray-400 text-xs mb-4">
                  Stay updated with our latest creations
                </p>
                <div className="flex justify-center gap-4">
                  {socialLinks.map((social, idx) => (
                    <a
                      key={idx}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-12 h-12 ${social.bgColor} rounded-2xl flex items-center justify-center text-white ${social.hoverBg} transition hover:scale-110 shadow-sm`}
                    >
                      <social.icon className="text-lg" />
                    </a>
                  ))}
                </div>
              </div>

              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/9779823939106?text=Hi! I want to place a custom order with Radhana Art."
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white rounded-2xl p-5 text-center transition hover:shadow-xl hover:-translate-y-0.5"
              >
                <FaWhatsapp className="text-4xl mb-3 block mx-auto" />
                <h3 className="font-main text-lg mb-1">Order on WhatsApp</h3>
                <p className="font-sub text-green-100 text-sm">
                  Get the fastest response for your custom order
                </p>
                <div className="mt-3 inline-flex items-center gap-1 font-sub text-xs text-green-200">
                  <span className="w-2 h-2 bg-green-300 rounded-full animate-pulse"></span>{" "}
                  Usually replies instantly
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;

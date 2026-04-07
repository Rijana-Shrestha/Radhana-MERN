import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  FaSearch,
  FaChevronDown,
  FaThumbsUp,
  FaThumbsDown,
  FaWhatsapp,
  FaPhone,
  FaEnvelope,
} from "react-icons/fa";

const FAQ = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      id: 1,
      category: "general",
      question: "What services does Radhana Art provide?",
      answer:
        "Radhana Art specializes in Wooden QR Codes, Wooden Photo Engraving, Custom Keyrings, Acrylic Awards, 3D Number Plates, Wooden Logo Signs, ACP Signboards, Neon Light Boards, Leaf Art, and all types of custom laser cutting and engraving works.",
    },
    {
      id: 2,
      category: "general",
      question: "Where are you located?",
      answer:
        "Our workshop is located at Sitapaila, Kathmandu, Nepal. We're open Sunday to Friday from 10:00 AM to 7:00 PM. Saturday is closed. You're welcome to visit us directly or contact us on WhatsApp.",
    },
    {
      id: 3,
      category: "design",
      question: "Do you provide custom designs?",
      answer:
        "Yes! We create 100% custom designs based on your requirements — including size, design, font, material, and finish. You can send us your own design or we'll create one for you. We send a design preview before crafting.",
    },
    {
      id: 4,
      category: "design",
      question: "Can I provide my own design or photo?",
      answer:
        "Absolutely! You can provide designs in JPG, PNG, PDF, AI, CDR, or SVG formats. We also work with photographs for photo engravings. If you don't have a design ready, just share your idea and our team will create it.",
    },
    {
      id: 5,
      category: "design",
      question: "Will I see a preview before you craft the product?",
      answer:
        "Yes! We always send a digital preview of the engraving design before we start crafting. You can request changes until you're completely satisfied. We only begin production after your explicit approval.",
    },
    {
      id: 6,
      category: "design",
      question: "Are the wooden QR codes scannable?",
      answer:
        "Yes! All our wooden QR codes are fully scannable. We laser-engrave with precision to ensure proper contrast. We test every QR code before delivery. They work with all standard QR scanner apps on smartphones.",
    },
    {
      id: 7,
      category: "orders",
      question: "How do I place an order?",
      answer:
        "You can place an order by: (1) WhatsApp us at +977 9823939106, (2) Using our website's checkout, (3) Emailing us at radhanaart@gmail.com, or (4) Visiting our workshop in Sitapaila, Kathmandu.",
    },
    {
      id: 8,
      category: "orders",
      question: "How long does it take to complete an order?",
      answer:
        "Standard orders take 2–3 working days. Bulk orders or complex custom designs may take 4–7 days. Rush orders (24-hour delivery) are available for select products at an additional charge — contact us to confirm availability.",
    },
    {
      id: 9,
      category: "orders",
      question: "What is the minimum order quantity?",
      answer:
        "The minimum order quantity is just one (1) piece. We accept single-item orders as well as bulk orders. For bulk orders of 50+ pieces, we offer special pricing and priority scheduling.",
    },
    {
      id: 10,
      category: "pricing",
      question: "How is pricing determined?",
      answer:
        "Pricing depends on: material type (wood, acrylic, ACP), product size, design complexity, quantity ordered, and finishing requirements. Contact us with your project details for a free custom quote.",
    },
    {
      id: 11,
      category: "pricing",
      question: "Do you offer bulk order discounts?",
      answer:
        "Yes! We offer attractive discounts for bulk orders. Orders of 10+ pieces get 10% off, 50+ pieces get 20% off, and 100+ pieces get custom pricing. Perfect for corporate gifts, wedding favors, and promotional items.",
    },
    {
      id: 12,
      category: "delivery",
      question: "Do you provide delivery services?",
      answer:
        "Yes! We offer free delivery within Kathmandu valley. For locations outside Kathmandu, we use trusted courier services. Delivery charges outside the valley depend on location and package weight.",
    },
    {
      id: 13,
      category: "delivery",
      question: "Can I pick up my order directly from your workshop?",
      answer:
        "Yes! You're welcome to pick up your order from our workshop at Sitapaila, Kathmandu. Our workshop is open Sunday to Friday, 10:00 AM to 7:00 PM. We'll notify you via WhatsApp when your order is ready for pickup.",
    },
    {
      id: 14,
      category: "payment",
      question: "What payment methods are available?",
      answer:
        "We accept: eSewa, Khalti, Bank Transfer (Nepal Investment Bank), Cash on Delivery (within Kathmandu), and Cash at our workshop. For bulk orders, we require 50% advance payment before starting production.",
    },
  ];

  const categories = [
    { value: "all", label: "All Questions", icon: "fa-question-circle" },
    { value: "general", label: "General", icon: "fa-info-circle" },
    { value: "design", label: "Design", icon: "fa-pencil-ruler" },
    { value: "orders", label: "Orders", icon: "fa-shopping-bag" },
    { value: "pricing", label: "Pricing", icon: "fa-tag" },
    { value: "delivery", label: "Delivery", icon: "fa-truck" },
    { value: "payment", label: "Payment", icon: "fa-credit-card" },
  ];

  const filteredFaqs = faqs.filter((faq) => {
    const matchesCategory =
      activeCategory === "all" || faq.category === activeCategory;
    const matchesSearch =
      searchTerm === "" ||
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleFAQ = (id) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  const highlightText = (text, search) => {
    if (!search) return text;
    const parts = text.split(new RegExp(`(${search})`, "gi"));
    return parts.map((part, i) =>
      part.toLowerCase() === search.toLowerCase() ? (
        <mark key={i} className="bg-yellow-200 text-gray-800 rounded px-0.5">
          {part}
        </mark>
      ) : (
        part
      ),
    );
  };

  const categoryColors = {
    general: "bg-amber-100 text-amber-700",
    design: "bg-purple-100 text-purple-700",
    orders: "bg-blue-100 text-blue-700",
    pricing: "bg-green-100 text-green-700",
    delivery: "bg-orange-100 text-orange-700",
    payment: "bg-red-100 text-red-700",
  };

  return (
    <>
      <Helmet>
        <title>FAQ - Radhana Art</title>
        <meta
          name="description"
          content="Frequently asked questions about our laser engraving services, custom orders, pricing, delivery, and payment methods."
        />
      </Helmet>

      {/* Hero Section */}
      <section
        className="py-12 md:py-16 px-6 md:px-8 lg:px-12 lotus-bg relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #f0f7ff, #fff, #fff5f8)",
        }}
      >
        <div className="container mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary border border-secondary/20 rounded-full px-4 py-1.5 text-sm font-sub font-medium mb-4">
            <i className="fas fa-question-circle text-xs"></i> Have Questions?
          </div>
          <h1 className="font-main text-3xl md:text-4xl lg:text-5xl text-gray-800 mb-3">
            Frequently Asked Questions
          </h1>
          <p className="font-sub text-gray-400 text-[15px] max-w-xl mx-auto mb-6">
            Find answers to common questions about our laser engraving services
          </p>

          {/* Search Bar */}
          <div className="max-w-lg mx-auto relative">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search your question..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full py-4 pl-12 pr-4 border-2 border-gray-200 bg-white rounded-2xl shadow-sm focus:outline-none focus:border-primary transition text-sm"
            />
          </div>

          <div className="flex items-center justify-center gap-2 font-sub text-sm text-gray-400 mt-4">
            <Link to="/" className="hover:text-primary transition">
              Home
            </Link>
            <i className="fas fa-chevron-right text-[9px]"></i>
            <span className="text-secondary font-medium">FAQ</span>
          </div>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="bg-white border-b border-gray-100 sticky top-[88px] z-40 shadow-sm">
        <div className="container mx-auto px-4 md:px-8 lg:px-12 py-3">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`flex-shrink-0 px-4 py-2 rounded-xl font-sub text-sm font-medium transition-all duration-200 flex items-center gap-1.5 ${
                  activeCategory === cat.value
                    ? "bg-primary text-white border-primary"
                    : "bg-white text-gray-600 border border-gray-200 hover:border-primary hover:text-primary"
                }`}
              >
                <i className={`fas ${cat.icon} text-xs`}></i> {cat.label}
              </button>
            ))}
          </div>
          {searchTerm && (
            <p className="font-sub text-sm text-gray-500 mt-3">
              Found{" "}
              <span className="font-semibold text-primary">
                {filteredFaqs.length}
              </span>{" "}
              results for "{searchTerm}"
            </p>
          )}
        </div>
      </section>

      {/* FAQ List */}
      <section className="py-10 md:py-14 px-6 md:px-8 lg:px-12 bg-white min-h-[400px]">
        <div className="container mx-auto max-w-3xl">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-16">
              <i className="fas fa-search text-5xl text-gray-200 mb-4 block"></i>
              <h3 className="font-main text-xl text-gray-500 mb-2">
                No results found
              </h3>
              <p className="font-sub text-gray-400 text-sm mb-5">
                Try a different search term or browse all questions
              </p>
              <button
                onClick={() => {
                  setSearchTerm("");
                  setActiveCategory("all");
                }}
                className="bg-primary text-white font-sub text-sm font-medium px-6 py-2.5 rounded-xl hover:bg-secondary transition"
              >
                Show All Questions
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredFaqs.map((faq, idx) => (
                <div
                  key={faq.id}
                  className="border border-gray-100 rounded-2xl bg-white hover:border-primary/20 transition-all overflow-hidden"
                >
                  <button
                    onClick={() => toggleFAQ(faq.id)}
                    className="w-full px-5 md:px-6 pt-5 pb-4 text-left flex items-start gap-4"
                  >
                    <div className="flex-1">
                      <span
                        className={`inline-block font-sub text-[10px] font-semibold px-2.5 py-1 rounded-full mb-2.5 ${categoryColors[faq.category]}`}
                      >
                        {
                          categories.find((c) => c.value === faq.category)
                            ?.label
                        }
                      </span>
                      <h3 className="font-sub font-semibold text-gray-800 text-sm md:text-base leading-snug">
                        {highlightText(faq.question, searchTerm)}
                      </h3>
                    </div>
                    <div
                      className={`flex-shrink-0 w-8 h-8 bg-gray-50 rounded-xl flex items-center justify-center transition-all duration-300 ${openFAQ === faq.id ? "bg-primary text-white" : "hover:bg-gray-100"}`}
                    >
                      <FaChevronDown
                        className={`text-gray-400 text-xs transition-transform duration-300 ${openFAQ === faq.id ? "rotate-180 text-white" : ""}`}
                      />
                    </div>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${openFAQ === faq.id ? "max-h-96" : "max-h-0"}`}
                  >
                    <div className="px-5 md:px-6 pb-5">
                      <div className="h-px bg-gray-100 mb-4"></div>
                      <p className="font-sub text-gray-500 text-sm leading-relaxed">
                        {highlightText(faq.answer, searchTerm)}
                      </p>
                      <div className="flex gap-3 mt-4">
                        <span className="font-sub text-xs text-gray-400">
                          Was this helpful?
                        </span>
                        <button className="font-sub text-xs text-green-600 hover:text-green-700 transition flex items-center gap-1">
                          <FaThumbsUp /> Yes
                        </button>
                        <button className="font-sub text-xs text-red-400 hover:text-red-500 transition flex items-center gap-1">
                          <FaThumbsDown /> No
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-16 px-6 bg-slate-50 lotus-bg">
        <div className="container mx-auto flex justify-center reveal">
          <div className="bg-white p-10 md:p-12 rounded-2xl shadow-xl max-w-2xl w-full text-center border border-gray-100">
            <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-5">
              <i className="fas fa-headset text-secondary text-2xl"></i>
            </div>
            <h2 className="font-main text-2xl md:text-3xl text-gray-800 mb-3">
              Still Have Questions?
            </h2>
            <p className="font-sub text-gray-400 text-[15px] mb-7 leading-relaxed">
              Can't find the answer you're looking for? Our friendly team is
              here to help — just reach out!
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a
                href="https://wa.me/9779823939106"
                target="_blank"
                rel="noopener noreferrer"
                className="flex justify-center items-center gap-2 px-7 py-3.5 bg-green-600 hover:bg-green-700 rounded-xl text-white font-sub font-semibold transition hover:shadow-lg hover:-translate-y-0.5"
              >
                <FaWhatsapp className="text-xl" /> Chat on WhatsApp
              </a>
              <a
                href="tel:+9779823939106"
                className="flex justify-center items-center gap-2 px-7 py-3.5 bg-primary hover:bg-secondary rounded-xl text-white font-sub font-semibold transition hover:shadow-lg hover:-translate-y-0.5"
              >
                <FaPhone className="text-lg" /> Call Now
              </a>
              <Link
                to="/contact"
                className="flex justify-center items-center gap-2 px-7 py-3.5 border-2 border-gray-200 hover:border-primary rounded-xl text-gray-600 hover:text-primary font-sub font-semibold transition"
              >
                <FaEnvelope className="text-lg" /> Send Message
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default FAQ;

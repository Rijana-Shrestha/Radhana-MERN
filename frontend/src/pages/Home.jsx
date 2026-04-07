import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import API from "../services/api";

const Home = () => {
  const navigate = useNavigate();
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [galleryImages, setGalleryImages] = useState([]);

  useEffect(() => {
    fetchFeaturedProducts();
    fetchGalleryImages();
    setupScrollReveal();
    setupCounters();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      console.log("Fetching products...");
      const response = await API.get("/products?limit=6&sort=popular");
      console.log("API Response:", response.data);

      // Handle different response structures
      let products = [];
      if (response.data.success) {
        products = response.data.products;
      } else if (Array.isArray(response.data)) {
        products = response.data;
      } else if (
        response.data.products &&
        Array.isArray(response.data.products)
      ) {
        products = response.data.products;
      }

      console.log("Products found:", products.length);
      setFeaturedProducts(products);
    } catch (error) {
      console.error("Error fetching products:", error);
      // Fallback to sample products if API fails
      setFeaturedProducts(getSampleProducts());
    } finally {
      setLoading(false);
    }
  };

  const fetchGalleryImages = async () => {
    try {
      const response = await API.get("/gallery");
      if (response.data.success && response.data.items) {
        setGalleryImages(response.data.items.slice(0, 6));
      }
    } catch (error) {
      console.error("Error fetching gallery:", error);
      // Fallback gallery images
      setGalleryImages([
        {
          image:
            "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?q=80&w=500",
          title: "Wooden Engraving",
        },
        {
          image:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=500",
          title: "Custom Design",
        },
        {
          image:
            "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?q=80&w=800",
          title: "QR Code Stand",
        },
        {
          image:
            "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=500",
          title: "Keyrings",
        },
        {
          image:
            "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=500",
          title: "Award Plaque",
        },
        {
          image:
            "https://images.unsplash.com/photo-1528360983277-13d401cdc186?q=80&w=500",
          title: "Neon Sign",
        },
      ]);
    }
  };

  // Sample products for fallback
  const getSampleProducts = () => {
    return [
      {
        _id: "1",
        name: "Wooden Photo Frame",
        description: "Beautiful laser engraved wooden photo frame",
        price: 500,
        maxPrice: 1500,
        images: [
          "https://images.unsplash.com/photo-1582269847642-87432658c952?q=80&w=600",
        ],
        badge: "Popular",
        badgeColor: "bg-green-500",
        inStock: true,
        stars: 5,
        reviews: 124,
        category: "wooden",
      },
      {
        _id: "2",
        name: "QR Code Stand",
        description: "Wooden QR code stand for businesses",
        price: 800,
        maxPrice: 2500,
        images: [
          "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=600",
        ],
        badge: "Trending",
        badgeColor: "bg-primary",
        inStock: true,
        stars: 5,
        reviews: 87,
        category: "qr",
      },
      {
        _id: "3",
        name: "Custom Keychain",
        description: "Personalized laser engraved keychain",
        price: 300,
        maxPrice: 800,
        images: [
          "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=600",
        ],
        badge: "New",
        badgeColor: "bg-secondary",
        inStock: true,
        stars: 4,
        reviews: 56,
        category: "keyring",
      },
      {
        _id: "4",
        name: "Acrylic Award",
        description: "Premium acrylic trophy for corporate events",
        price: 1200,
        maxPrice: 5000,
        images: [
          "https://images.unsplash.com/photo-1495121553079-4c61bcce1894?q=80&w=600",
        ],
        badge: "",
        badgeColor: "",
        inStock: true,
        stars: 5,
        reviews: 43,
        category: "award",
      },
      {
        _id: "5",
        name: "3D Number Plate",
        description: "Custom 3D acrylic number plate",
        price: 1500,
        maxPrice: 3000,
        images: [
          "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=600",
        ],
        badge: "Hot",
        badgeColor: "bg-orange-500",
        inStock: true,
        stars: 5,
        reviews: 98,
        category: "numberplate",
      },
      {
        _id: "6",
        name: "ACP Signboard",
        description: "Professional ACP business signboard",
        price: 5000,
        maxPrice: 50000,
        images: [
          "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=600",
        ],
        badge: "",
        badgeColor: "",
        inStock: true,
        stars: 4,
        reviews: 31,
        category: "signboard",
      },
    ];
  };

  const setupScrollReveal = () => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 },
    );

    setTimeout(() => {
      document
        .querySelectorAll(".reveal, .reveal-left, .reveal-right")
        .forEach((el) => {
          observer.observe(el);
        });
    }, 100);
  };

  const setupCounters = () => {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const target = parseInt(entry.target.getAttribute("data-target"));
            const suffix = entry.target.getAttribute("data-suffix") || "";
            let current = 0;
            const increment = target / 80;
            const timer = setInterval(() => {
              current += increment;
              if (current >= target) {
                entry.target.textContent = target.toLocaleString() + suffix;
                clearInterval(timer);
              } else {
                entry.target.textContent =
                  Math.floor(current).toLocaleString() + suffix;
              }
            }, 20);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 },
    );

    setTimeout(() => {
      document.querySelectorAll(".counter").forEach((el) => {
        counterObserver.observe(el);
      });
    }, 100);
  };

  // Navigation handlers for categories
  const handleCategoryClick = (category) => {
    navigate(`/products?category=${category}`);
  };

  const handleForWhomClick = (forWhom) => {
    navigate(`/products?for=${forWhom}`);
  };

  const handleOccasionClick = (occasion) => {
    navigate(`/products?occ=${occasion}`);
  };

  const handlePriceClick = (maxPrice) => {
    navigate(`/products?maxprice=${maxPrice}`);
  };

  const categories = [
    {
      name: "Personalized Gifts",
      image:
        "https://images.unsplash.com/photo-1582269847642-87432658c952?q=80&w=800",
      link: "/products?category=personalized",
      badge: "Best Seller",
      badgeColor: "bg-secondary",
      count: "50+ Products",
    },
    {
      name: "Home Decor",
      image:
        "https://images.unsplash.com/photo-1528360983277-13d401cdc186?q=80&w=800",
      link: "/products?category=homedecor",
      badge: "New Arrivals",
      badgeColor: "bg-primary",
      count: "25+ Products",
    },
    {
      name: "Corporate Gifting",
      image:
        "https://images.unsplash.com/photo-1495121553079-4c61bcce1894?q=80&w=800",
      link: "/products?category=corporate",
      badge: "Corporate",
      badgeColor: "bg-amber-500",
      count: "30+ Products",
    },
  ];

  const subCategories = [
    {
      icon: "fa-heart",
      label: "For Mother",
      link: "/products?for=mother",
      color: "pink",
      onClick: () => handleForWhomClick("mother"),
    },
    {
      icon: "fa-user-tie",
      label: "For Father",
      link: "/products?for=father",
      color: "blue",
      onClick: () => handleForWhomClick("father"),
    },
    {
      icon: "fa-rings-wedding",
      label: "Anniversary",
      link: "/products?occ=anniversary",
      color: "rose",
      onClick: () => handleOccasionClick("anniversary"),
    },
    {
      icon: "fa-birthday-cake",
      label: "Birthday",
      link: "/products?occ=birthday",
      color: "amber",
      onClick: () => handleOccasionClick("birthday"),
    },
    {
      icon: "fa-qrcode",
      label: "QR Codes",
      link: "/products?category=qr",
      color: "indigo",
      onClick: () => handleCategoryClick("qr"),
    },
    {
      icon: "fa-tag",
      label: "Under Rs.500",
      link: "/products?maxprice=500",
      color: "green",
      onClick: () => handlePriceClick(500),
    },
  ];

  const howItWorks = [
    {
      icon: "fa-image",
      title: "Upload Your Photo",
      desc: "Send us your image via WhatsApp or email after placing your order",
      color: "primary",
      step: 1,
    },
    {
      icon: "fa-pencil-ruler",
      title: "Design Preview",
      desc: "We create and send your preview for approval — unlimited edits included",
      color: "secondary",
      step: 2,
    },
    {
      icon: "fa-check-double",
      title: "You Approve",
      desc: "Request changes freely until you're completely happy — no surprises",
      color: "green",
      step: 3,
    },
    {
      icon: "fa-truck-fast",
      title: "Craft & Deliver",
      desc: "We engrave with precision and deliver safely to your door in 2–3 days",
      color: "amber",
      step: 4,
    },
  ];

  const whyChooseUs = [
    {
      icon: "fa-award",
      title: "Premium Quality",
      desc: "Precision laser-engraved with sharp details and a flawless finish guaranteed on every piece",
      color: "primary",
    },
    {
      icon: "fa-sliders-h",
      title: "Fully Customizable",
      desc: "Every item designed exactly the way you want — unlimited edits before we start crafting",
      color: "green",
    },
    {
      icon: "fa-hand-holding-usd",
      title: "Affordable Pricing",
      desc: "Top craftsmanship at transparent prices — bulk order discounts always available",
      color: "amber",
    },
    {
      icon: "fa-truck-fast",
      title: "Fast & Reliable",
      desc: "2–3 day turnaround with reliable delivery across Kathmandu valley",
      color: "secondary",
    },
  ];

  const testimonials = [
    {
      name: "Ramesh Shrestha",
      role: "Business Owner",
      image: "https://randomuser.me/api/portraits/men/45.jpg",
      rating: 5,
      text: "The wooden QR code plaques for my restaurant are beautiful and functional. Customers love scanning them. Highly recommended!",
    },
    {
      name: "Sita Poudel",
      role: "Wedding Planner",
      image: "https://randomuser.me/api/portraits/women/32.jpg",
      rating: 5,
      text: "Custom wooden wedding invitations that were absolutely stunning! Quality exceeded expectations. The design preview made everything perfect!",
    },
    {
      name: "Bikram Thapa",
      role: "Corporate Manager",
      image: "https://randomuser.me/api/portraits/men/22.jpg",
      rating: 5,
      text: "Amazing acrylic awards for our company event. Precision engraving and premium finish beyond our expectations!",
    },
  ];

  const companies = [
    {
      name: "Himalayan Kitchen",
      icon: "fa-utensils",
      color: "from-orange-400 to-red-500",
      type: "Restaurant",
    },
    {
      name: "Hotel Annapurna",
      icon: "fa-hotel",
      color: "from-blue-500 to-blue-700",
      type: "5-Star Hotel",
    },
    {
      name: "Organic Nepal",
      icon: "fa-leaf",
      color: "from-green-500 to-emerald-600",
      type: "Organic Products",
    },
    {
      name: "KTM Academy",
      icon: "fa-graduation-cap",
      color: "from-purple-500 to-purple-700",
      type: "Education",
    },
    {
      name: "NIC Asia Bank",
      icon: "fa-building",
      color: "from-amber-400 to-yellow-600",
      type: "Banking",
    },
    {
      name: "Bliss Salon",
      icon: "fa-spa",
      color: "from-pink-500 to-rose-600",
      type: "Beauty",
    },
    {
      name: "TechNepal",
      icon: "fa-laptop",
      color: "from-teal-500 to-cyan-600",
      type: "IT Company",
    },
    {
      name: "Yeti Airlines",
      icon: "fa-plane",
      color: "from-indigo-500 to-blue-700",
      type: "Aviation",
    },
    {
      name: "Grande Hospital",
      icon: "fa-heartbeat",
      color: "from-red-500 to-rose-600",
      type: "Healthcare",
    },
    {
      name: "Bhat-Bhateni",
      icon: "fa-store",
      color: "from-orange-500 to-amber-600",
      type: "Retail",
    },
    {
      name: "Nepal Telecom",
      icon: "fa-broadcast-tower",
      color: "from-sky-500 to-blue-600",
      type: "Telecom",
    },
    {
      name: "Sipradi Trading",
      icon: "fa-car",
      color: "from-emerald-500 to-green-700",
      type: "Automobile",
    },
  ];

  // Get display images for gallery
  const getGalleryImages = () => {
    if (galleryImages.length > 0) {
      return galleryImages.map((item) => item.image);
    }
    return [
      "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?q=80&w=500",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=500",
      "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?q=80&w=800",
      "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=500",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=500",
      "https://images.unsplash.com/photo-1528360983277-13d401cdc186?q=80&w=500",
    ];
  };

  return (
    <>
      <Helmet>
        <title>
          Radhana Art — Laser Engraving & Customized Gifts, Kathmandu
        </title>
        <meta
          name="description"
          content="Transform your memories into timeless art with Radhana Art. Premium laser engraving and customized gifts in Kathmandu."
        />
      </Helmet>

      {/* Hero Section - Same as before */}
      <section className="relative min-h-[88vh] flex items-center py-16 md:py-20 px-6 md:px-8 lg:px-12 bg-gradient-to-br from-slate-50 via-blue-50/40 to-pink-50/30 lotus-bg overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-32 -left-32 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute top-10 right-10 text-[120px] text-primary/5 font-main leading-none pointer-events-none select-none">
          ॐ
        </div>

        <div className="container mx-auto">
          <div className="flex flex-col lg:flex-row items-center lg:justify-between gap-12 lg:gap-16">
            <div className="lg:w-1/2">
              <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary border border-secondary/20 rounded-full px-4 py-1.5 text-sm font-sub font-medium mb-5">
                <i className="fas fa-om text-xs"></i> Divine Craftsmanship from
                Kathmandu
              </div>
              <h1 className="font-main text-3xl md:text-4xl lg:text-5xl xl:text-[56px] font-bold mb-5 leading-tight text-gray-800">
                Laser Engraving &amp;
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-500 to-secondary">
                  Customized Gifts
                </span>
              </h1>
              <p className="font-sub text-gray-500 text-[15px] md:text-[17px] mb-8 leading-relaxed max-w-lg">
                Transform your memories into timeless art. From wooden QR codes
                to personalized photo engravings — each piece crafted with
                divine precision and love.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mb-9">
                <Link
                  to="/products"
                  className="font-sub bg-primary text-white px-7 py-3.5 rounded-xl text-center hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/25 hover:-translate-y-0.5 transition-all duration-300 font-medium flex items-center justify-center gap-2"
                >
                  <i className="fas fa-store"></i> Explore Products
                </Link>
                <Link
                  to="/contact"
                  className="font-sub bg-secondary text-white px-7 py-3.5 rounded-xl text-center hover:bg-secondary/90 hover:shadow-xl hover:shadow-secondary/25 hover:-translate-y-0.5 transition-all duration-300 font-medium flex items-center justify-center gap-2"
                >
                  <i className="fas fa-envelope"></i> Get Custom Quote
                </Link>
              </div>
              <div className="flex flex-wrap gap-3">
                <div className="flex items-center gap-2 text-sm font-sub text-gray-600 bg-white/80 backdrop-blur-sm rounded-xl px-3 py-2 shadow-sm border border-gray-100">
                  <div className="w-7 h-7 bg-green-100 rounded-lg flex items-center justify-center">
                    <i className="fas fa-check text-green-600 text-xs"></i>
                  </div>
                  Premium Quality
                </div>
                <div className="flex items-center gap-2 text-sm font-sub text-gray-600 bg-white/80 backdrop-blur-sm rounded-xl px-3 py-2 shadow-sm border border-gray-100">
                  <div className="w-7 h-7 bg-blue-100 rounded-lg flex items-center justify-center">
                    <i className="fas fa-truck-fast text-blue-600 text-xs"></i>
                  </div>
                  Fast Delivery
                </div>
                <div className="flex items-center gap-2 text-sm font-sub text-gray-600 bg-white/80 backdrop-blur-sm rounded-xl px-3 py-2 shadow-sm border border-gray-100">
                  <div className="w-7 h-7 bg-pink-100 rounded-lg flex items-center justify-center">
                    <i className="fas fa-heart text-secondary text-xs"></i>
                  </div>
                  Laser Engraved
                </div>
                <div className="flex items-center gap-2 text-sm font-sub text-gray-600 bg-white/80 backdrop-blur-sm rounded-xl px-3 py-2 shadow-sm border border-gray-100">
                  <div className="w-7 h-7 bg-amber-100 rounded-lg flex items-center justify-center">
                    <i className="fas fa-star text-amber-500 text-xs"></i>
                  </div>
                  4.9★ Rated
                </div>
              </div>
            </div>

            <div className="lg:w-1/2">
              <div className="relative">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-gray-300/50 animate-float">
                  <img
                    src="https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?q=80&w=800&auto=format&fit=crop"
                    className="w-full h-[380px] md:h-[460px] object-cover"
                    alt="Laser Engraved Products"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-white/90 backdrop-blur-md rounded-xl p-3.5 flex items-center justify-between shadow-lg">
                      <div>
                        <p className="font-main text-primary text-sm font-semibold">
                          Custom Wooden Engraving
                        </p>
                        <div className="flex items-center gap-0.5 mt-0.5">
                          {[...Array(5)].map((_, i) => (
                            <i
                              key={i}
                              className="fas fa-star text-amber-400 text-xs"
                            ></i>
                          ))}
                          <span className="font-sub text-gray-400 text-xs ml-1">
                            5.0
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-sub text-gray-400 text-[10px]">
                          Starting from
                        </p>
                        <p className="font-sub text-secondary font-bold text-base">
                          Rs. 500
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="absolute -top-5 -left-5 bg-white rounded-2xl shadow-xl p-3.5 text-center min-w-[90px] border border-gray-100 animate-float"
                  style={{ animationDelay: "0.5s" }}
                >
                  <div className="font-main text-2xl font-bold text-primary">
                    5K+
                  </div>
                  <div className="font-sub text-xs text-gray-500 mt-0.5">
                    Happy Clients
                  </div>
                </div>
                <div
                  className="absolute -bottom-5 -right-5 bg-secondary text-white rounded-2xl shadow-xl p-3.5 text-center min-w-[90px] animate-float"
                  style={{ animationDelay: "1s" }}
                >
                  <div className="font-main text-2xl font-bold">4.9★</div>
                  <div className="font-sub text-xs opacity-90 mt-0.5">
                    Avg Rating
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SHOP BY CATEGORY - Fixed navigation */}
      <section className="py-14 md:py-16 px-6 md:px-8 lg:px-12 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-10 reveal">
            <span className="font-sub text-secondary text-sm font-semibold uppercase tracking-widest">
              Browse By Category
            </span>
            <h2 className="font-main text-2xl md:text-3xl lg:text-4xl mt-2 mb-2 text-gray-800">
              Shop Our Collections
            </h2>
            <p className="font-sub text-gray-400 text-[15px] max-w-lg mx-auto">
              Find the perfect gift for every person, occasion, and budget
            </p>
          </div>

          {/* Main category cards - Fixed onClick navigation */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
            {categories.map((category, idx) => (
              <div
                key={idx}
                className="reveal cat-card rounded-2xl cursor-pointer h-64 md:h-72 relative overflow-hidden group"
                onClick={() => navigate(category.link)}
              >
                <img
                  src={category.image}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  alt={category.name}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
                  <div
                    className={`inline-flex items-center gap-1.5 ${category.badgeColor}/90 text-white font-sub text-[10px] font-bold px-2.5 py-1 rounded-full mb-2 uppercase tracking-wider`}
                  >
                    <i className="fas fa-heart text-[8px]"></i> {category.badge}
                  </div>
                  <h3 className="font-main text-white text-xl font-bold leading-tight mb-1">
                    {category.name}
                  </h3>
                  <p className="font-sub text-white/80 text-xs mb-3">
                    Explore our collection
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="font-sub text-white text-xs bg-white/20 backdrop-blur-sm px-2.5 py-1 rounded-full">
                      {category.count}
                    </span>
                    <span className="font-sub text-white text-xs flex items-center gap-1 group-hover:gap-2 transition-all">
                      Shop Now{" "}
                      <i className="fas fa-arrow-right text-[10px]"></i>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Sub-category pills - Fixed onClick navigation */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {subCategories.map((item, idx) => (
              <div
                key={idx}
                onClick={item.onClick}
                className="reveal flex flex-col items-center gap-2 bg-gray-50 border border-gray-100 rounded-2xl p-4 hover:bg-gray-100 hover:border-gray-300 transition-all group cursor-pointer"
              >
                <div
                  className={`w-10 h-10 bg-${item.color}-100 rounded-xl flex items-center justify-center text-${item.color}-500 text-lg group-hover:bg-${item.color}-500 group-hover:text-white transition-all`}
                >
                  <i className={`fas ${item.icon}`}></i>
                </div>
                <span className="font-sub text-xs font-semibold text-gray-700 text-center">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-16 md:py-20 px-6 md:px-8 lg:px-12 bg-slate-50 peacock-bg">
        <div className="container mx-auto">
          <div className="text-center mb-12 reveal">
            <span className="font-sub text-secondary text-sm font-semibold uppercase tracking-widest">
              Simple Process
            </span>
            <h2 className="font-main text-2xl md:text-3xl lg:text-4xl mt-2 mb-3 text-gray-800">
              How It Works
            </h2>
            <p className="font-sub text-gray-400 text-[15px] max-w-xl mx-auto">
              Ordering your custom engraving is simple — you'll see a design
              preview before we ever craft it
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((step, idx) => (
              <div key={idx} className="reveal text-center group">
                <div className="relative mb-5 inline-block">
                  <div
                    className={`w-20 h-20 bg-white border-2 border-${step.color}/15 rounded-2xl flex items-center justify-center mx-auto shadow-sm group-hover:bg-${step.color} group-hover:border-${step.color} group-hover:shadow-lg group-hover:shadow-${step.color}/30 group-hover:-translate-y-1 transition-all duration-400`}
                  >
                    <i
                      className={`fas ${step.icon} text-${step.color} text-3xl group-hover:text-white transition-colors duration-300`}
                    ></i>
                  </div>
                  <div
                    className={`absolute -top-2 -right-2 w-7 h-7 bg-${step.color} text-white rounded-full text-xs font-sub font-bold flex items-center justify-center shadow`}
                  >
                    {step.step}
                  </div>
                </div>
                <h3 className="font-main text-gray-800 text-lg mb-2">
                  {step.title}
                </h3>
                <p className="font-sub text-gray-400 text-sm leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-16 md:py-20 px-6 md:px-8 lg:px-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900"></div>
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'url("https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?q=80&w=1600&auto=format&fit=crop")',
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        ></div>
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] text-white text-[500px] font-main leading-none pointer-events-none select-none">
          ॐ
        </div>

        <div className="container mx-auto relative z-10">
          <div className="text-center mb-12 reveal">
            <span className="font-sub text-amber-400 text-sm font-semibold uppercase tracking-widest">
              Our Promise
            </span>
            <h2 className="font-main text-white text-2xl md:text-3xl lg:text-4xl mt-2 mb-3">
              Why Choose Radhana Art?
            </h2>
            <p className="font-sub text-gray-300 text-[15px] max-w-xl mx-auto">
              We combine traditional craftsmanship with modern laser technology
              to deliver excellence
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {whyChooseUs.map((item, idx) => (
              <div
                key={idx}
                className="reveal bg-white/8 backdrop-blur-sm border border-white/10 p-7 rounded-2xl hover:bg-white hover:shadow-2xl transition-all duration-500 group cursor-default"
              >
                <div
                  className={`w-14 h-14 bg-${item.color}/20 group-hover:bg-${item.color} rounded-2xl flex items-center justify-center mb-5 transition-all`}
                >
                  <i
                    className={`fas ${item.icon} text-${item.color} group-hover:text-white text-2xl transition-colors`}
                  ></i>
                </div>
                <h3
                  className={`font-main text-white group-hover:text-${item.color} text-lg mb-2 transition-colors`}
                >
                  {item.title}
                </h3>
                <p className="font-sub text-gray-400 group-hover:text-gray-500 text-sm leading-relaxed transition-colors">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPANIES MARQUEE */}
      <section className="py-12 md:py-14 bg-white border-y border-gray-100">
        <div className="container mx-auto px-6 mb-8 reveal">
          <div className="text-center">
            <span className="font-sub text-secondary text-sm font-semibold uppercase tracking-widest">
              Trusted By
            </span>
            <h2 className="font-main text-2xl md:text-3xl text-gray-800 mt-2">
              Companies We've Worked With
            </h2>
            <p className="font-sub text-gray-400 text-sm mt-1 max-w-lg mx-auto">
              From local restaurants to large corporations — trusted by
              businesses across Nepal
            </p>
          </div>
        </div>
        <div className="overflow-hidden relative">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>
          <div
            className="flex animate-marquee"
            style={{ animation: "marqueeAnim 30s linear infinite" }}
          >
            {[...companies, ...companies].map((company, idx) => (
              <div
                key={idx}
                className="flex-shrink-0 flex flex-col items-center gap-2 bg-white border border-gray-100 rounded-2xl p-4 mx-2 w-[130px] hover:border-primary hover:shadow-md transition-all"
              >
                <div
                  className={`w-12 h-12 bg-gradient-to-br ${company.color} rounded-xl flex items-center justify-center`}
                >
                  <i className={`fas ${company.icon} text-white text-lg`}></i>
                </div>
                <p className="font-sub font-semibold text-gray-800 text-xs text-center leading-tight">
                  {company.name}
                </p>
                <p className="font-sub text-gray-400 text-[10px]">
                  {company.type}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS COUNTER */}
      <section className="py-14 bg-gradient-to-r from-primary to-blue-700 px-6 relative overflow-hidden">
        <div className="absolute inset-0 text-white/5 font-main text-[300px] flex items-center justify-center leading-none pointer-events-none select-none">
          ॐ
        </div>
        <div className="container mx-auto relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            <div className="reveal">
              <div
                className="font-main text-4xl md:text-5xl font-bold counter"
                data-target="5000"
                data-suffix="+"
              >
                5000+
              </div>
              <p className="font-sub text-sm mt-2 text-blue-100">
                Happy Customers
              </p>
            </div>
            <div className="reveal">
              <div
                className="font-main text-4xl md:text-5xl font-bold counter"
                data-target="10000"
                data-suffix="+"
              >
                10,000+
              </div>
              <p className="font-sub text-sm mt-2 text-blue-100">
                Products Crafted
              </p>
            </div>
            <div className="reveal">
              <div className="font-main text-4xl md:text-5xl font-bold">
                4.9<span className="text-amber-300 text-3xl">★</span>
              </div>
              <p className="font-sub text-sm mt-2 text-blue-100">
                Average Rating
              </p>
            </div>
            <div className="reveal">
              <div
                className="font-main text-4xl md:text-5xl font-bold counter"
                data-target="5"
                data-suffix="+"
              >
                5+
              </div>
              <p className="font-sub text-sm mt-2 text-blue-100">
                Years Experience
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS - Fixed empty products */}
      <section className="py-16 md:py-20 px-6 md:px-8 lg:px-12 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12 reveal">
            <span className="font-sub text-secondary text-sm font-semibold uppercase tracking-widest">
              Featured Collection
            </span>
            <h2 className="font-main text-2xl md:text-3xl lg:text-4xl mt-2 mb-3 text-gray-800">
              Popular Products
            </h2>
            <p className="font-sub text-gray-400 text-[15px] max-w-lg mx-auto">
              Our most loved laser-engraved creations
            </p>
          </div>

          {loading ? (
            <div className="flex justify-center py-12">
              <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : featuredProducts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">
                No products found. Please add products to the database.
              </p>
              <Link
                to="/admin/products"
                className="mt-4 inline-block bg-primary text-white px-6 py-2 rounded-lg"
              >
                Go to Admin Panel
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProducts.map((product, idx) => (
                <div
                  key={product._id}
                  className="reveal bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden hover:-translate-y-1.5 group"
                  style={{ transitionDelay: `${idx * 100}ms` }}
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={product.images?.[0]}
                      alt={product.name}
                      className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {product.badge && (
                      <span
                        className={`absolute top-3 left-3 ${product.badgeColor || "bg-primary"} text-white text-[11px] font-sub font-bold px-2.5 py-1 rounded-full shadow`}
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
                      <i className="fas fa-eye mr-1 text-xs"></i> Quick View
                    </Link>
                  </div>
                  <div className="p-4">
                    <h3 className="font-main text-[16px] text-primary mb-1 group-hover:text-secondary transition-colors line-clamp-1">
                      {product.name}
                    </h3>
                    <p className="font-sub text-gray-400 text-xs leading-relaxed mb-2 line-clamp-2">
                      {product.description}
                    </p>
                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <i
                          key={i}
                          className={`fas fa-star text-xs ${i < (product.stars || 5) ? "text-amber-400" : "text-gray-200"}`}
                        ></i>
                      ))}
                      <span className="font-sub text-xs text-gray-400 ml-1">
                        ({product.reviews || 0})
                      </span>
                    </div>
                    <div className="flex items-end justify-between mb-3">
                      <div>
                        <p className="font-sub text-gray-400 text-[10px]">
                          Starting from
                        </p>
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
                      <button className="flex items-center justify-center gap-1.5 bg-primary hover:bg-secondary text-white py-2.5 rounded-xl font-sub text-xs font-medium transition-all hover:shadow-lg">
                        <i className="fas fa-shopping-cart text-sm"></i> Add to
                        Cart
                      </button>
                      <a
                        href={`https://wa.me/9779823939106?text=Hi! I'm interested in: ${encodeURIComponent(product.name)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1.5 bg-green-600 hover:bg-green-700 text-white py-2.5 rounded-xl font-sub text-xs font-medium transition-all hover:shadow-lg"
                      >
                        <i className="fab fa-whatsapp text-sm"></i> WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="flex justify-center mt-10 reveal">
            <Link
              to="/products"
              className="font-sub border-2 border-primary text-primary px-8 py-3.5 rounded-xl hover:bg-primary hover:text-white transition-all duration-300 font-medium flex items-center gap-2 hover:shadow-lg hover:shadow-primary/30"
            >
              View All Products <i className="fas fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section className="py-16 md:py-20 px-6 md:px-8 lg:px-12 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12 reveal">
            <span className="font-sub text-secondary text-sm font-semibold uppercase tracking-widest">
              Our Work
            </span>
            <h2 className="font-main text-2xl md:text-3xl lg:text-4xl mt-2 mb-3 text-gray-800">
              Customer Creations
            </h2>
            <p className="font-sub text-gray-400 text-[15px] max-w-lg mx-auto">
              Real engravings made from our customers' photos and ideas — each
              one unique
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {getGalleryImages().map((img, idx) => (
              <div
                key={idx}
                className={`reveal group relative overflow-hidden rounded-2xl cursor-pointer ${idx === 2 ? "col-span-2" : "aspect-square"}`}
                style={idx === 2 ? { aspectRatio: "2/1" } : {}}
              >
                <img
                  src={img}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  alt={`Gallery ${idx + 1}`}
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center rounded-2xl">
                  <i className="fas fa-search-plus text-white text-2xl"></i>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-10 reveal">
            <Link
              to="/gallery"
              className="font-sub border-2 border-primary text-primary px-8 py-3.5 rounded-xl hover:bg-primary hover:text-white transition-all duration-300 font-medium flex items-center gap-2 hover:shadow-lg hover:shadow-primary/30"
            >
              View Full Gallery <i className="fas fa-images"></i>
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-16 md:py-20 bg-slate-50 peacock-bg px-6 md:px-8 lg:px-12">
        <div className="container mx-auto">
          <div className="text-center mb-12 reveal">
            <span className="font-sub text-secondary text-sm font-semibold uppercase tracking-widest">
              Happy Customers
            </span>
            <h2 className="font-main text-2xl md:text-3xl lg:text-4xl mt-2 mb-3 text-gray-800">
              What Our Customers Say
            </h2>
            <p className="font-sub text-gray-400 text-[15px]">
              Trusted by businesses and individuals across Kathmandu
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, idx) => (
              <div
                key={idx}
                className="reveal bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 p-6 relative overflow-hidden group"
              >
                <div className="absolute -top-2 -right-2 text-[90px] text-secondary/8 font-serif leading-none select-none group-hover:text-secondary/15 transition">
                  "
                </div>
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={testimonial.image}
                    className="w-14 h-14 rounded-full object-cover border-2 border-primary/10"
                    alt={testimonial.name}
                  />
                  <div>
                    <h3 className="font-sub font-semibold text-gray-800 text-sm">
                      {testimonial.name}
                    </h3>
                    <p className="font-sub text-xs text-gray-400">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <i
                      key={i}
                      className="fas fa-star text-amber-400 text-sm"
                    ></i>
                  ))}
                </div>
                <p className="font-sub text-gray-500 text-sm leading-relaxed">
                  {testimonial.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-secondary via-pink-600 to-secondary px-6 md:px-8 lg:px-12 relative overflow-hidden">
        <div className="absolute inset-0 peacock-bg opacity-20 pointer-events-none"></div>
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.04] text-white text-[500px] font-main leading-none pointer-events-none select-none">
          ॐ
        </div>
        <div className="container mx-auto relative z-10 text-center reveal">
          <h2 className="font-main text-white text-2xl md:text-3xl lg:text-4xl mb-3">
            Ready to Create Something Timeless?
          </h2>
          <p className="font-sub text-pink-100 text-[15px] mb-8 max-w-xl mx-auto">
            Experience the quality and craftsmanship that makes Radhana Art the
            top choice in Kathmandu
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="https://wa.me/9779823939106"
              target="_blank"
              rel="noopener noreferrer"
              className="flex justify-center items-center gap-2 px-7 py-3.5 bg-green-600 hover:bg-green-700 rounded-xl text-white font-sub font-medium hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
            >
              <i className="fab fa-whatsapp text-xl"></i> Order on WhatsApp
            </a>
            <Link
              to="/contact"
              className="flex justify-center items-center gap-2 px-7 py-3.5 bg-white/20 hover:bg-white/30 border border-white/30 rounded-xl text-white font-sub font-medium hover:-translate-y-0.5 transition-all duration-300"
            >
              <i className="fas fa-envelope text-lg"></i> Send a Message
            </Link>
            <Link
              to="/products"
              className="flex justify-center items-center gap-2 px-7 py-3.5 bg-white text-secondary hover:bg-gray-50 rounded-xl font-sub font-medium hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
            >
              <i className="fas fa-store text-lg"></i> Browse Products
            </Link>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes marqueeAnim {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marqueeAnim 30s linear infinite;
          display: flex;
          width: fit-content;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
        .company-card {
          transition: all 0.3s;
        }
        .company-card:hover {
          border-color: #145faf;
          box-shadow: 0 4px 16px rgba(20, 95, 175, 0.12);
          transform: translateY(-3px);
        }
        .cat-card {
          transition: all 0.35s ease;
          cursor: pointer;
        }
        .cat-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
        }
        .reveal {
          opacity: 0;
          transform: translateY(30px);
          transition:
            opacity 0.7s ease,
            transform 0.7s ease;
        }
        .reveal.visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </>
  );
};

export default Home;

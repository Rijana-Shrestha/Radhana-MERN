import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useInView } from "react-intersection-observer";
import { Helmet } from "react-helmet-async";
import { FaStar, FaShoppingCart, FaWhatsapp, FaEye } from "react-icons/fa";
import ProductCard from "../components/Common/ProductCard";
import Loader from "../components/Common/Loader";
import API from "../services/api";

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const { ref: heroRef, inView: heroInView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  const { ref: statsRef, inView: statsInView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      const { data } = await API.get("/products?limit=6&sort=popular");
      if (data.success) {
        setFeaturedProducts(data.products);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  // Counter animation
  useEffect(() => {
    if (statsInView) {
      const counters = document.querySelectorAll(".counter");
      counters.forEach((counter) => {
        const target = parseInt(counter.getAttribute("data-target"));
        const suffix = counter.getAttribute("data-suffix") || "";
        let current = 0;
        const increment = target / 80;
        const updateCounter = () => {
          current += increment;
          if (current < target) {
            counter.textContent = Math.floor(current).toLocaleString() + suffix;
            requestAnimationFrame(updateCounter);
          } else {
            counter.textContent = target.toLocaleString() + suffix;
          }
        };
        updateCounter();
      });
    }
  }, [statsInView]);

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
      text: "Custom wooden wedding invitations that were absolutely stunning! Quality exceeded expectations.",
    },
    {
      name: "Bikram Thapa",
      role: "Corporate Manager",
      image: "https://randomuser.me/api/portraits/men/22.jpg",
      rating: 5,
      text: "Amazing acrylic awards for our company event. Precision engraving and premium finish beyond our expectations!",
    },
  ];

  return (
    <>
      <Helmet>
        <title>
          Radhana Art — Premium Laser Engraving & Customized Gifts, Kathmandu
        </title>
        <meta
          name="description"
          content="Transform your memories into timeless art with Radhana Art. Premium laser engraving and customized gifts in Kathmandu."
        />
      </Helmet>

      {/* Hero Section */}
      <section className="relative min-h-[88vh] flex items-center py-16 md:py-20 px-6 md:px-8 lg:px-12 bg-gradient-to-br from-slate-50 via-blue-50/40 to-pink-50/30 lotus-bg overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-32 -left-32 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="container mx-auto">
          <div className="flex flex-col lg:flex-row items-center lg:justify-between gap-12 lg:gap-16">
            <div className="lg:w-1/2" ref={heroRef}>
              <div
                className={`inline-flex items-center gap-2 bg-secondary/10 text-secondary border border-secondary/20 rounded-full px-4 py-1.5 text-sm font-sub font-medium mb-5 transition-all duration-700 ${heroInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              >
                <i className="fas fa-om text-xs"></i> Divine Craftsmanship from
                Kathmandu
              </div>
              <h1
                className={`font-main text-3xl md:text-4xl lg:text-5xl xl:text-[56px] font-bold mb-5 leading-tight text-gray-800 transition-all duration-700 delay-100 ${heroInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              >
                Laser Engraving &amp;
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-500 to-secondary">
                  Customized Gifts
                </span>
              </h1>
              <p
                className={`font-sub text-gray-500 text-[15px] md:text-[17px] mb-8 leading-relaxed max-w-lg transition-all duration-700 delay-200 ${heroInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              >
                Transform your memories into timeless art. From wooden QR codes
                to personalized photo engravings — each piece crafted with
                divine precision and love.
              </p>
              <div
                className={`flex flex-col sm:flex-row gap-3 mb-9 transition-all duration-700 delay-300 ${heroInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              >
                <Link
                  to="/products"
                  className="btn-primary flex items-center justify-center gap-2"
                >
                  <i className="fas fa-store"></i> Explore Products
                </Link>
                <Link
                  to="/contact"
                  className="btn-secondary flex items-center justify-center gap-2"
                >
                  <i className="fas fa-envelope"></i> Get Custom Quote
                </Link>
              </div>
              <div
                className={`flex flex-wrap gap-3 transition-all duration-700 delay-400 ${heroInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              >
                {[
                  { icon: "fa-check", text: "Premium Quality", color: "green" },
                  {
                    icon: "fa-truck-fast",
                    text: "Fast Delivery",
                    color: "blue",
                  },
                  { icon: "fa-heart", text: "Laser Engraved", color: "pink" },
                  { icon: "fa-star", text: "4.9★ Rated", color: "amber" },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 text-sm font-sub text-gray-600 bg-white/80 backdrop-blur-sm rounded-xl px-3 py-2 shadow-sm border border-gray-100"
                  >
                    <div
                      className={`w-7 h-7 bg-${item.color}-100 rounded-lg flex items-center justify-center`}
                    >
                      <i
                        className={`fas ${item.icon} text-${item.color}-600 text-xs`}
                      ></i>
                    </div>
                    {item.text}
                  </div>
                ))}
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
                            <FaStar
                              key={i}
                              className="text-amber-400 text-xs"
                            />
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

      {/* Categories Section */}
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
            {categories.map((category, idx) => (
              <div
                key={idx}
                className="reveal cat-card rounded-2xl cursor-pointer h-64 md:h-72 relative overflow-hidden group"
                onClick={() => (window.location.href = category.link)}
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

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {[
              {
                icon: "fa-heart",
                label: "For Mother",
                link: "/products?for=mother",
                color: "pink",
              },
              {
                icon: "fa-user-tie",
                label: "For Father",
                link: "/products?for=father",
                color: "blue",
              },
              {
                icon: "fa-rings-wedding",
                label: "Anniversary",
                link: "/products?occ=anniversary",
                color: "rose",
              },
              {
                icon: "fa-birthday-cake",
                label: "Birthday",
                link: "/products?occ=birthday",
                color: "amber",
              },
              {
                icon: "fa-qrcode",
                label: "QR Codes",
                link: "/products?category=qr",
                color: "indigo",
              },
              {
                icon: "fa-tag",
                label: "Under Rs.500",
                link: "/products?maxprice=500",
                color: "green",
              },
            ].map((item, idx) => (
              <Link
                key={idx}
                to={item.link}
                className="reveal flex flex-col items-center gap-2 bg-gray-50 border border-gray-100 rounded-2xl p-4 hover:bg-gray-100 hover:border-gray-300 transition-all group"
              >
                <div
                  className={`w-10 h-10 bg-${item.color}-100 rounded-xl flex items-center justify-center text-${item.color}-500 text-lg group-hover:bg-${item.color}-500 group-hover:text-white transition-all`}
                >
                  <i className={`fas ${item.icon}`}></i>
                </div>
                <span className="font-sub text-xs font-semibold text-gray-700 text-center">
                  {item.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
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

      {/* Stats Counter */}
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

      {/* Featured Products */}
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
            <Loader />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProducts.slice(0, 6).map((product, idx) => (
                <div
                  key={product._id}
                  className="reveal"
                  style={{ transitionDelay: `${idx * 100}ms` }}
                >
                  <ProductCard product={product} />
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

      {/* Testimonials */}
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
                    <FaStar key={i} className="text-amber-400 text-sm" />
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

      {/* CTA Section */}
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
    </>
  );
};

export default Home;

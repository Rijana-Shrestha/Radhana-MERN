import React, { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  FaHeart,
  FaAward,
  FaSlidersH,
  FaHandHoldingUsd,
  FaTruck,
  FaUsers,
  FaLeaf,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaWhatsapp,
} from "react-icons/fa";
import { useInView } from "react-intersection-observer";

const AboutUs = () => {
  const { ref: statsRef, inView: statsInView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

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

  const teamMembers = [
    {
      name: "Rajesh Shrestha",
      role: "Founder & CEO",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      social: { facebook: "#", instagram: "#", linkedin: "#" },
    },
    {
      name: "Sita Gurung",
      role: "Head of Design",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      social: { facebook: "#", instagram: "#", linkedin: "#" },
    },
    {
      name: "Amit Thapa",
      role: "Production Manager",
      image: "https://randomuser.me/api/portraits/men/22.jpg",
      social: { facebook: "#", instagram: "#", linkedin: "#" },
    },
    {
      name: "Anita Pradhan",
      role: "Customer Success",
      image: "https://randomuser.me/api/portraits/women/65.jpg",
      social: { facebook: "#", instagram: "#", linkedin: "#" },
    },
  ];

  const values = [
    {
      icon: FaAward,
      title: "Premium Quality",
      description:
        "Every product is precision laser-engraved, ensuring sharp details, long life, and a finish that exceeds expectations",
      color: "primary",
    },
    {
      icon: FaSlidersH,
      title: "100% Customizable",
      description:
        "From QR codes to portraits, every item is designed exactly the way you envision — with design previews before crafting",
      color: "green",
    },
    {
      icon: FaHandHoldingUsd,
      title: "Affordable Pricing",
      description:
        "Top-quality craftsmanship at transparent, reasonable prices. Bulk order discounts always available",
      color: "amber",
    },
    {
      icon: FaTruck,
      title: "Fast Delivery",
      description:
        "2–3 day turnaround with reliable delivery across Kathmandu valley and courier options outside valley",
      color: "blue",
    },
    {
      icon: FaUsers,
      title: "Customer Focused",
      description:
        "Your satisfaction is our priority. We're available on WhatsApp throughout the entire process",
      color: "purple",
    },
    {
      icon: FaLeaf,
      title: "Eco-Friendly",
      description:
        "We use sustainable materials and eco-conscious processes — because we care about our environment too",
      color: "green",
    },
  ];

  const timeline = [
    {
      year: "2020",
      title: "Founded in Kathmandu",
      description:
        "Started with a simple vision — bring high-quality laser engraving to Nepal. A single machine, a small workshop, and a big dream.",
    },
    {
      year: "2021",
      title: "500+ Happy Customers",
      description:
        "Word spread. From wooden QR codes to wedding invitations, we became the go-to laser engraving studio in Kathmandu.",
    },
    {
      year: "2023",
      title: "Expanded Product Range",
      description:
        "Added neon signboards, 3D number plates, leaf art, and acrylic awards to our growing catalog of custom products.",
    },
    {
      year: "2025",
      title: "5,000+ Customers & Growing",
      description:
        "Today, Radhana Art is one of the most trusted names in custom engraving in Nepal — serving individuals, businesses, and institutions.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>About Us - Radhana Art</title>
        <meta
          name="description"
          content="Learn about Radhana Art - premium laser engraving services in Kathmandu. Our story, mission, values, and the team behind your personalized gifts."
        />
      </Helmet>

      {/* Hero Section */}
      <section
        className="py-14 md:py-20 px-6 md:px-8 lg:px-12 relative overflow-hidden lotus-bg"
        style={{
          background:
            "linear-gradient(135deg, #f0f7ff 0%, #fff 50%, #fff5f8 100%)",
        }}
      >
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="container mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary border border-secondary/20 rounded-full px-4 py-1.5 text-sm font-sub font-medium mb-5">
            <i className="fas fa-om text-xs"></i> Our Story
          </div>
          <h1 className="font-main text-3xl md:text-4xl lg:text-5xl text-gray-800 mb-4">
            About Radhana Art
          </h1>
          <p className="font-sub text-gray-400 text-[15px] max-w-2xl mx-auto mb-4 leading-relaxed">
            At Radhana Art, we blend the timeless love of Radha &amp; Krishna
            with modern laser technology to craft personalized, meaningful gifts
            that last a lifetime
          </p>
          <div className="flex items-center justify-center gap-2 font-sub text-sm text-gray-400">
            <Link to="/" className="hover:text-primary transition">
              Home
            </Link>
            <i className="fas fa-chevron-right text-[9px]"></i>
            <span className="text-secondary font-medium">About Us</span>
          </div>
        </div>
      </section>

      {/* The Name Section */}
      <section className="py-16 md:py-20 px-6 md:px-8 lg:px-12 bg-white">
        <div className="container mx-auto">
          <div className="flex flex-col items-center mb-10 reveal">
            <FaHeart className="text-secondary text-3xl mb-3" />
            <h2 className="font-main text-2xl md:text-3xl lg:text-4xl text-center mb-3">
              The Name Behind the Brand
            </h2>
            <p className="font-sub text-gray-400 text-sm text-center max-w-md">
              A name born from divine inspiration
            </p>
          </div>
          <div className="flex justify-center reveal">
            <div className="max-w-4xl w-full relative">
              <div className="absolute -top-3 -left-3 w-10 h-10 border-t-2 border-l-2 border-secondary/40 rounded-tl-xl"></div>
              <div className="absolute -bottom-3 -right-3 w-10 h-10 border-b-2 border-r-2 border-primary/40 rounded-br-xl"></div>
              <div className="bg-gradient-to-br from-secondary to-pink-600 rounded-2xl shadow-2xl p-8 md:p-12 relative overflow-hidden">
                <div className="absolute top-4 right-6 text-white/10 text-[120px] font-main leading-none select-none">
                  ॐ
                </div>
                <div className="flex justify-center mb-6">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                    <FaHeart className="text-white text-2xl" />
                  </div>
                </div>
                <p className="font-sub text-[15px] md:text-[17px] text-white/90 leading-relaxed text-center relative z-10">
                  <strong className="text-white text-xl font-main block mb-3">
                    Radhana Art
                  </strong>
                  draws its name from the timeless love story of{" "}
                  <strong>Radha and Krishna</strong> — a divine bond that
                  represents beauty, devotion, creativity, and eternal
                  connection. Just as Radha and Krishna's love is celebrated
                  through art, music, and dance, we at Radhana Art celebrate
                  your memories and milestones through the art of laser
                  engraving. Each piece we create is infused with the same
                  dedication and craftsmanship that honors this divine
                  inspiration. Located in the heart of Kathmandu, Radhana Art
                  has become synonymous with premium quality, artistic
                  precision, and personalized service.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Timeline */}
      <section className="py-16 md:py-20 px-6 md:px-8 lg:px-12 bg-slate-50 peacock-bg">
        <div className="container mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            <div className="lg:w-1/2 reveal-left">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?q=80&w=800&auto=format&fit=crop"
                  alt="Our Workshop"
                  className="rounded-2xl shadow-2xl w-full h-auto"
                />
                <div className="absolute -bottom-5 -right-5 bg-white rounded-2xl shadow-xl p-4 text-center min-w-[110px] border border-gray-100">
                  <p className="font-main text-3xl font-bold text-primary">
                    5+
                  </p>
                  <p className="font-sub text-xs text-gray-500 mt-0.5">
                    Years of Craft
                  </p>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 reveal-right">
              <span className="font-sub text-secondary text-sm font-semibold uppercase tracking-widest mb-2 block">
                Our Journey
              </span>
              <h2 className="font-main text-2xl md:text-3xl lg:text-4xl text-primary mb-6">
                Our Story
              </h2>
              <div className="space-y-6">
                {timeline.map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center flex-shrink-0 shadow-lg shadow-primary/30">
                        <span className="text-white font-sub font-bold text-xs">
                          {item.year}
                        </span>
                      </div>
                      {idx < timeline.length - 1 && (
                        <div className="flex-1 w-0.5 bg-gradient-to-b from-primary to-secondary mt-2 min-h-[40px]"></div>
                      )}
                    </div>
                    <div className="pb-6">
                      <h3 className="font-sub font-semibold text-gray-800 mb-1">
                        {item.title}
                      </h3>
                      <p className="font-sub text-gray-500 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-16 md:py-20 px-6 md:px-8 lg:px-12 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12 reveal">
            <span className="font-sub text-secondary text-sm font-semibold uppercase tracking-widest mb-2 block">
              What Drives Us
            </span>
            <h2 className="font-main text-2xl md:text-3xl lg:text-4xl text-gray-800 mb-3">
              Our Mission &amp; Values
            </h2>
            <p className="font-sub text-gray-400 text-[15px] max-w-xl mx-auto">
              The principles that guide every piece we create
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger max-w-5xl mx-auto">
            {values.map((value, idx) => (
              <div
                key={idx}
                className="reveal bg-slate-50 p-7 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:-translate-y-1"
              >
                <div
                  className={`w-14 h-14 bg-${value.color}-100 rounded-2xl flex items-center justify-center mb-5 text-${value.color}-600 text-2xl`}
                >
                  <value.icon />
                </div>
                <h3
                  className={`font-main text-${value.color}-600 text-lg mb-2`}
                >
                  {value.title}
                </h3>
                <p className="font-sub text-gray-500 text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Counter */}
      <section
        className="py-14 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #145faf, #1e40af)" }}
      >
        <div className="absolute inset-0 text-white/5 font-main text-[300px] flex items-center justify-center leading-none pointer-events-none select-none">
          ॐ
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white stagger">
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

      {/* Team Section */}
      <section className="py-16 md:py-20 px-6 md:px-8 lg:px-12 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12 reveal">
            <span className="font-sub text-secondary text-sm font-semibold uppercase tracking-widest mb-2 block">
              The People
            </span>
            <h2 className="font-main text-2xl md:text-3xl lg:text-4xl text-gray-800 mb-3">
              Meet Our Team
            </h2>
            <p className="font-sub text-gray-400 text-[15px]">
              The talented craftspeople behind every piece
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger">
            {teamMembers.map((member, idx) => (
              <div
                key={idx}
                className="reveal bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                    <div className="flex gap-3">
                      <a
                        href={member.social.facebook}
                        className="w-9 h-9 bg-white/20 hover:bg-white rounded-full flex items-center justify-center text-white hover:text-blue-600 transition"
                      >
                        <FaFacebookF className="text-sm" />
                      </a>
                      <a
                        href={member.social.instagram}
                        className="w-9 h-9 bg-white/20 hover:bg-white rounded-full flex items-center justify-center text-white hover:text-pink-600 transition"
                      >
                        <FaInstagram className="text-sm" />
                      </a>
                      <a
                        href={member.social.linkedin}
                        className="w-9 h-9 bg-white/20 hover:bg-white rounded-full flex items-center justify-center text-white hover:text-blue-500 transition"
                      >
                        <i className="fab fa-linkedin-in text-sm"></i>
                      </a>
                    </div>
                  </div>
                </div>
                <div className="p-5 text-center">
                  <h3 className="font-sub font-bold text-gray-800 text-base">
                    {member.name}
                  </h3>
                  <p className="font-sub text-secondary text-xs mt-0.5 font-medium">
                    {member.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-white px-6">
        <div className="container mx-auto text-center max-w-3xl reveal">
          <h2 className="font-main text-2xl md:text-3xl lg:text-4xl text-gray-800 mb-4">
            Ready to Create Something Amazing?
          </h2>
          <p className="font-sub text-gray-400 mb-8 text-[15px] leading-relaxed">
            Let's bring your ideas to life with our premium laser engraving
            services. Every piece tells a story — let us tell yours.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/products"
              className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-secondary text-white font-sub font-semibold px-8 py-3.5 rounded-xl transition-all hover:shadow-lg hover:-translate-y-0.5"
            >
              <i className="fas fa-store"></i> Browse Products
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-sub font-semibold px-8 py-3.5 rounded-xl transition-all hover:shadow-lg hover:-translate-y-0.5"
            >
              <i className="fas fa-phone"></i> Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutUs;

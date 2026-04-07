import React from "react";
import { Link } from "react-router-dom";
import {
  FaHeart,
  FaAward,
  FaHandHoldingUsd,
  FaTruck,
  FaUsers,
  FaLeaf,
} from "react-icons/fa";

const AboutUs = () => {
  const values = [
    {
      icon: FaAward,
      title: "Premium Quality",
      desc: "Precision laser-engraved with sharp details and flawless finish",
      color: "text-primary",
    },
    {
      icon: FaHandHoldingUsd,
      title: "Affordable Pricing",
      desc: "Top craftsmanship at transparent prices with bulk discounts",
      color: "text-green-600",
    },
    {
      icon: FaTruck,
      title: "Fast & Reliable",
      desc: "2-3 day turnaround with reliable delivery across Kathmandu",
      color: "text-blue-600",
    },
    {
      icon: FaUsers,
      title: "Customer Focused",
      desc: "Your satisfaction is our priority, available on WhatsApp",
      color: "text-purple-600",
    },
    {
      icon: FaLeaf,
      title: "Eco-Friendly",
      desc: "Using sustainable materials and eco-conscious processes",
      color: "text-green-500",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="py-16 px-6 md:px-8 lg:px-12 bg-gradient-to-br from-slate-50 to-pink-50">
        <div className="container mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary rounded-full px-4 py-1.5 text-sm font-sub font-medium mb-4">
            <FaHeart className="text-xs" /> Our Story
          </div>
          <h1 className="font-main text-3xl md:text-4xl lg:text-5xl text-gray-800 mb-4">
            About Radhana Art
          </h1>
          <p className="font-sub text-gray-500 max-w-2xl mx-auto">
            At Radhana Art, we blend timeless craftsmanship with modern laser
            technology to create personalized, meaningful gifts.
          </p>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-6 md:px-8 lg:px-12 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-main text-2xl md:text-3xl text-gray-800 mb-3">
              Our Values
            </h2>
            <p className="text-gray-400">What makes us different</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, idx) => (
              <div
                key={idx}
                className="bg-gray-50 p-6 rounded-2xl text-center hover:shadow-lg transition"
              >
                <div
                  className={`w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4 ${value.color}`}
                >
                  <value.icon className="text-2xl" />
                </div>
                <h3 className="font-main text-lg text-gray-800 mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-500 text-sm">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 bg-gradient-to-r from-primary to-blue-700 text-white text-center">
        <div className="container mx-auto">
          <h2 className="font-main text-2xl md:text-3xl mb-3">
            Ready to Create Something Amazing?
          </h2>
          <p className="mb-6">
            Let's bring your ideas to life with our premium laser engraving
            services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/products"
              className="bg-white text-primary px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Browse Products
            </Link>
            <Link
              to="/contact"
              className="bg-secondary text-white px-6 py-3 rounded-lg font-semibold hover:bg-secondary/90 transition"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutUs;

"use client";
import React, { useState } from "react";

export const SubmitSection = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    email: "",
    tourType: "",
    message: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  const blogArticles = [
    {
      id: 1,
      date: "Sep 09, 2024",
      readTime: "6 Min Read",
      title: "Tourm Reveals New Eco-Friendly Resort in Maldives",
      image: "/images/cartImg(1).jpg"
    },
    {
      id: 2,
      date: "Sep 10, 2024",
      readTime: "8 Min Read",
      title: "Essential Packing List for Your Next Beach Vacation",
      image: "/images/cartImg(2).jpg"
    },
    {
      id: 3,
      date: "Sep 05, 2024",
      readTime: "6 Min Read",
      title: "Tourm Commits to Carbon-Neutral Beach Holidays",
      image: "/images/cartImg(3).jpg"
    },
  ];

  return (
    <div className="w-full font-sans">
      {/* Contact Section */}
      <div
        className="relative min-h-screen flex flex-col md:flex-row items-center justify-center px-6 py-16 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/imagess.jpg')" }}
      >
        {/* Contact Form */}
        <div className="w-full md:w-1/2 max-w-md bg-white rounded-2xl shadow-xl p-8 z-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative">
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                value={formData.firstName}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-sky-400 focus:outline-none"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
                👤
              </span>
            </div>

            <div className="relative">
              <input
                type="email"
                name="email"
                placeholder="Your Mail"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-sky-400 focus:outline-none"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
                ✉️
              </span>
            </div>

            <div className="relative">
              <select
                name="tourType"
                value={formData.tourType}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg bg-gray-50 focus:ring-2 focus:ring-sky-400 focus:outline-none"
              >
                <option value="">Select Tour Type</option>
                <option value="beach">Beach Tour</option>
                <option value="mountain">Mountain Tour</option>
                <option value="city">City Tour</option>
                <option value="adventure">Adventure Tour</option>
              </select>
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
                ▼
              </span>
            </div>

            <div className="relative">
              <textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleInputChange}
                rows="4"
                required
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-sky-400 focus:outline-none resize-none"
              ></textarea>
              <span className="absolute right-3 top-3 text-gray-500">📎</span>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-teal-500 text-white px-5 py-3 rounded-full">
              <button
                type="submit"
                className="flex items-center gap-2 font-semibold hover:opacity-90"
              >
                <span>Send Message</span> <span>✈️</span>
              </button>
              <div className="flex items-center gap-2 font-medium">
                <span>📞</span> <span>+012 345 6789</span>
              </div>
            </div>
          </form>
        </div>

        {/* Hero Text */}
        <div className="w-full md:w-1/2 text-white md:pl-12 mt-10 md:mt-0 text-center md:text-left">
          <h3 className="font-script text-2xl mb-2">Get in touch</h3>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
            Hi there! What can I do for you today?
          </h2>
          <p className="text-lg text-gray-200">
            We’d love to hear from you. Our friendly team is always here to chat.
          </p>
        </div>
      </div>

      {/* Blog Section */}
      <div className="bg-gray-50 py-20 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center mb-12">
          <div>
            <h3 className="font-script text-lg text-gray-500">News & Blog</h3>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
              Beach News and Insights
            </h2>
          </div>
          <button className="mt-6 md:mt-0 px-6 py-2 border-2 border-gray-800 rounded-full text-gray-800 font-semibold hover:bg-gray-800 hover:text-white transition">
            See More Articles →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
  {blogArticles.map((article, index) => (
    <div
      key={article.id}
      className={`bg-white rounded-2xl shadow-lg overflow-hidden hover:-translate-y-1 transition ${
        index === 2 ? "md:row-span-2" : ""
      }`}
    >
      {/* Зураг */}
      <div className="h-56 w-full">
        <img
          src={article.image} // зураг бүрт blog-1.jpg, blog-2.jpg гэх мэт нэр өгөөд хадгалаарай
          alt={article.title}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Текст хэсэг */}
      <div className="p-6 bg-sky-50">
        <div className="flex gap-4 text-sm text-gray-500 mb-3">
          <span>{article.date}</span>
          <span>{article.readTime}</span>
        </div>
        <h3 className="text-lg font-bold text-gray-800 mb-4">
          {article.title}
        </h3>
        <button className="px-4 py-2 border-2 border-sky-500 text-sky-500 rounded-full font-semibold hover:bg-sky-500 hover:text-white transition">
          Read More →
        </button>
      </div>
    </div>
  ))}
</div>
      </div>
    </div>
  );
};

"use client";
import React, { useState, useRef } from "react";

export const FollowSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const galleryRef = useRef(null);

  const galleryImages = [
    { id: 1, title: "Beach Walk", image: "/images/cartImg(1).jpg" },
    { id: 2, title: "Peaceful Beach", image: "/images/cartImg(2).jpg" },
    { id: 3, title: "Beach Fun", image: "/images/cartImg(3).jpg" },
    { id: 4, title: "Romantic Walk", image: "/images/cartImg(4).jpg" },
    { id: 5, title: "Resort View", image: "/images/cartImg(4).jpg" },
    { id: 6, title: "Ocean Waves", image: "/images/imagess.jpg" },
    { id: 7, title: "Beach Paradise", image: "/images/bg.jpg" },
  ];

  const scrollToImage = (index) => {
    if (galleryRef.current) {
      const imageWidth = 300;
      galleryRef.current.scrollTo({
        left: index * imageWidth,
        behavior: "smooth",
      });
    }
    setCurrentIndex(index);
  };

  return (
    <div className="w-full bg-gradient-to-br from-[#e8f4f8] to-[#d1e7dd] py-20 font-sans">
      {/* Header */}
      <div className="relative text-center py-16 px-5 overflow-hidden">
        <div className="relative z-10">
          <h3 className="font-[Brush Script MT] text-2xl md:text-3xl text-gray-600 mb-4">
            We Are On Instagram
          </h3>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800">
            Follow Us
          </h2>
          <div className="mt-6">
            <a
              href="/news"
              className="inline-block bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-full font-semibold transition-colors duration-200 shadow-lg hover:shadow-xl"
            >
              Latest News
            </a>
          </div>
        </div>
      </div>

      {/* Gallery */}
      <div className="px-5 py-10">
        <div
          ref={galleryRef}
          className="flex gap-5 overflow-x-auto scroll-smooth py-5 no-scrollbar"
        >
          {galleryImages.map((image) => (
            <div
              key={image.id}
              className="group flex-none w-[280px] h-[280px] rounded-xl shadow-lg relative overflow-hidden transition-transform duration-300 hover:scale-105 cursor-pointer"
            >
              {/* Image */}
              <img
                src={image.image}
                alt={image.title}
                className="w-full h-full object-cover transition-all duration-500 group-hover:blur-sm"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-blue-500/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                {/* Instagram Logo */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-14 h-14 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M7.5 2A5.5 5.5 0 002 7.5v9A5.5 5.5 0 007.5 22h9a5.5 5.5 0 005.5-5.5v-9A5.5 5.5 0 0016.5 2h-9zM12 7a5 5 0 110 10 5 5 0 010-10zm6.5.5a1.5 1.5 0 11-3.001-.001A1.5 1.5 0 0118.5 7.5zM12 9a3 3 0 100 6 3 3 0 000-6z" />
                </svg>
              </div>
            </div>
          ))}
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-8">
          {galleryImages.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollToImage(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentIndex
                  ? "bg-sky-400 scale-125"
                  : "bg-gray-300 hover:bg-sky-400"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

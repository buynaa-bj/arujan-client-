"use client";
import React, { useState } from "react";
import Image from "next/image";

export const TestimonialsSection = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Angelina Rose",
      role: "Traveller",
      rating: 5,
      text: "The home boasts sleek, contemporary architecture with clean lines and expansive windows, allowing natural light to flood the interiors. It incorporates passive design principles.",
      images: ["/images/imagess.jpg", "/images/cartImg(1).jpg"],
    },
    {
      id: 2,
      name: "David Wilson",
      role: "Business Traveler",
      rating: 5,
      text: "Professional service from start to finish. The travel arrangements were seamless and the support team was always available when needed. Highly recommended.",
      images: ["/images/cartImg(3).jpg", "/images/cartImg(2).jpg"],
    },
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const renderStars = (rating) =>
    Array.from({ length: 5 }, (_, index) => (
      <span
        key={index}
        className={`text-yellow-400 text-xl ${
          index < rating ? "opacity-100" : "opacity-30"
        }`}
      >
        ★
      </span>
    ));

  return (
    <section className="bg-sky-50 py-16">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-10">
        {/* Left side images */}
        <div className="flex gap-6">
          <div className="rounded-2xl overflow-hidden shadow-lg w-60 h-72 relative">
            <Image
              src={testimonials[currentTestimonial].images[0]}
              alt="main"
              fill
              className="object-cover"
            />
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg w-40 h-60 relative self-end">
            <Image
              src={testimonials[currentTestimonial].images[1]}
              alt="secondary"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Right side text */}
        <div className="max-w-lg">
          <h3 className="text-lg font-script text-gray-500 mb-2">
            Testimonials
          </h3>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            What Client Say About Us
          </h2>
          <p className="text-gray-700 text-lg italic mb-6">
            “{testimonials[currentTestimonial].text}”
          </p>

          <div className="mb-6">
            <h4 className="text-xl font-semibold text-gray-900">
              {testimonials[currentTestimonial].name}
            </h4>
            <span className="block text-gray-500 mb-2">
              {testimonials[currentTestimonial].role}
            </span>
            <div className="flex">{renderStars(testimonials[currentTestimonial].rating)}</div>
          </div>

          {/* Navigation buttons */}
          <div className="flex gap-4">
            <button
              onClick={prevTestimonial}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-sky-600 text-white text-xl hover:bg-sky-700 transition"
            >
              ‹
            </button>
            <button
              onClick={nextTestimonial}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-sky-600 text-white text-xl hover:bg-sky-700 transition"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

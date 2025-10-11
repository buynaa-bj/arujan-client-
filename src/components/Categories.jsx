"use client";
import React, { useState, useEffect } from "react";
import apiService from "@/utils/api";
import { IMAGE_BASE_URL } from "@/utils/api";

export const Categories = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch tours from backend
  useEffect(() => {
    const fetchTours = async () => {
      try {
        setLoading(true);
        const toursData = await apiService.getTours();
        setTours(toursData.data.data || []);
      } catch (error) {
        console.error("Failed to fetch tours:", error);
        setTours([]);
      } finally {
        setLoading(false);
      }
    };

    fetchTours();
  }, []);

  // Use tours from backend for tour categories
  const tourCategories = tours.slice(0, 5).map((tour, index) => ({
    id: tour.id || index + 1,
    name: tour.name || tour.title || `Tour ${index + 1}`,
    image: tour.image
      ? IMAGE_BASE_URL + tour.image
      : `/images/cartImg(${index + 1}).jpg`,
    description:
      tour.description || tour.shortDescription || "Amazing tour experience",
  }));

  const getImageGradient = (index) => {
    const gradients = [
      "from-blue-400 via-blue-500 to-blue-600",
      "from-yellow-400 via-orange-500 to-red-500",
      "from-cyan-300 via-blue-400 to-blue-500",
      "from-teal-300 via-cyan-400 to-blue-500",
      "from-gray-400 via-gray-500 to-gray-600",
    ];
    return gradients[index % gradients.length];
  };

  return (
    <section className="py-20 bg-white static">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">
            Tour Categories
          </p>
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
              Tour Classifications
            </h2>
          </div>
        </div>

        {/* Tour Cards */}
        <div className="relative">
          <div className="flex gap-8 overflow-x-auto pb-4 scrollbar-hide">
            {tourCategories.map((tour, index) => (
              <div
                key={tour.id}
                className="flex-shrink-0 w-80 cursor-pointer group"
                onClick={() => setActiveSlide(index)}
              >
                <div className="relative">
                  {/* Circular Image */}
                  <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-blue-100 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                    <div
                      className={`w-full h-full bg-gradient-to-br ${getImageGradient(
                        index
                      )} flex items-center justify-center relative`}
                    >
                      {/* Beach scene elements */}
                      <div className="absolute inset-0">
                        {/* Sand/beach area */}
                        <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-yellow-200 to-transparent"></div>

                        {/* Water waves */}
                        <div className="absolute bottom-1/3 left-0 right-0 h-1/4 bg-gradient-to-t from-blue-300/50 to-transparent"></div>

                        {/* Decorative elements based on beach type */}
                        {tour.image === "bondi" && (
                          <>
                            <div className="absolute top-1/4 right-1/4 w-8 h-8 bg-white/30 rounded-full"></div>
                            <div className="absolute top-1/3 left-1/4 w-6 h-6 bg-white/20 rounded-full"></div>
                          </>
                        )}

                        {tour.image === "copacabana" && (
                          <>
                            <div className="absolute top-1/2 left-1/3 w-4 h-4 bg-yellow-300/50 rounded-full"></div>
                            <div className="absolute top-1/2 right-1/3 w-3 h-3 bg-orange-300/50 rounded-full"></div>
                          </>
                        )}

                        {tour.image === "maldives1" && (
                          <>
                            <div className="absolute top-1/4 left-1/4 w-6 h-6 bg-white/40 rounded-full"></div>
                            <div className="absolute top-1/3 right-1/4 w-4 h-4 bg-cyan-200/50 rounded-full"></div>
                          </>
                        )}

                        {tour.image === "maldives2" && (
                          <>
                            <div className="absolute top-1/3 left-1/3 w-5 h-5 bg-white/30 rounded-full"></div>
                            <div className="absolute top-1/4 right-1/3 w-3 h-3 bg-teal-200/50 rounded-full"></div>
                          </>
                        )}

                        {tour.image === "boulders" && (
                          <>
                            <div className="absolute top-1/4 left-1/4 w-6 h-6 bg-gray-300/40 rounded-full"></div>
                            <div className="absolute top-1/3 right-1/4 w-4 h-4 bg-gray-400/30 rounded-full"></div>
                          </>
                        )}
                      </div>

                      {/* Beach name overlay */}
                      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white text-center">
                        <div className="bg-black/20 backdrop-blur-sm rounded-full px-4 py-2">
                          <p className="text-sm font-medium">{tour.name}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="mt-6 text-center">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {tour.name}
                    </h3>
                    <a
                      href="/card"
                      className="text-blue-500 hover:text-blue-600 font-medium text-sm transition-colors"
                    >
                      See More
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center mt-12 space-x-3">
          {tourCategories.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === activeSlide
                  ? "bg-blue-400 scale-125"
                  : "bg-gray-300 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Scroll to Top Button */}
      <div className="fixed bottom-24 right-8 z-40">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="w-12 h-12 bg-blue-400 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors shadow-lg"
        >
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 15l7-7 7 7"
            />
          </svg>
        </button>
      </div>
    </section>
  );
};

"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { IoMdArrowRoundForward } from "react-icons/io";

export const CartSection = () => {
  const brandLogos = [
    { name: "Wanderlust", icon: "✈️" },
    { name: "EXPLORER", icon: "🏔️" },
    { name: "MOUNTAIN", icon: "⛰️" },
    { name: "JEFFERSON", icon: "🏞️" },
    { name: "BLUELAKE", icon: "🏔️" },
    { name: "LIFE", icon: "🌊" },
    { name: "Adventure", icon: "🏕️" },
    { name: "Travel", icon: "🗺️" },
  ];

  const beachPackages = [
    {
      id: 1,
      name: "Boulders Beach Package",
      image: "/images/cartImg(1).jpg",
      rating: 4.8,
      price: "$980.00",
      duration: "7 Days",
      description: "South African beach with penguin colonies",
    },
    {
      id: 2,
      name: "Bali Private Beach Package",
      image: "/images/cartImg(2).jpg",
      rating: 4.8,
      price: "$980.00",
      duration: "7 Days",
      description: "Luxury private beach experience in Bali",
    },
    {
      id: 3,
      name: "Maldives Beach Package",
      image: "/images/cartImg(3).jpg",
      rating: 4.8,
      price: "$980.00",
      duration: "7 Days",
      description: "Paradise islands with crystal clear waters",
    },
    {
      id: 4,
      name: "Bali Private Beach Package",
      image: "/images/cartImg(4).jpg",
      rating: 4.8,
      price: "$980.00",
      duration: "7 Days",
      description: "Exclusive beach resort experience",
    },
    {
      id: 5,
      name: "Bali Private Beach Package",
      image: "/images/cartImg(4).jpg",
      rating: 4.8,
      price: "$980.00",
      duration: "7 Days",
      description: "Exclusive beach resort experience",
    },
  ];

  const getImageGradient = (imageType) => {
    switch (imageType) {
      case "boulders":
        return "from-gray-400 via-gray-500 to-gray-600";
      case "bali":
        return "from-cyan-300 via-blue-400 to-blue-500";
      case "maldives":
        return "from-teal-300 via-cyan-400 to-blue-500";
      case "bali2":
        return "from-emerald-300 via-teal-400 to-cyan-500";
      default:
        return "from-blue-400 to-blue-600";
    }
  };

  return (
    <section className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Brand Logos Slider */}
        <Swiper
          slidesPerView={3}
          spaceBetween={20}
          autoplay={{ delay: 2000 }}
          loop
          modules={[Autoplay]}
          className="mb-16"
          breakpoints={{
            640: { slidesPerView: 4 },
            1024: { slidesPerView: 6 },
          }}
        >
          {brandLogos.map((brand, index) => (
            <SwiperSlide key={index}>
              <div className="flex items-center gap-2 text-blue-600 font-semibold text-sm bg-white rounded-full justify-center">
                <span className="text-lg bg-blue-600 rounded-full p-2">{brand.icon}</span>
                <span className="text-blue-600">{brand.name}</span>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">
            Best Place For You
          </p>
          <div className="flex items-center justify-center gap-3 mb-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
              Our Destination Beach
            </h2>
            <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>

        {/* Beach Packages Slider */}
        <Swiper
          slidesPerView={4}
          spaceBetween={30}
          pagination={{ clickable: true }}
          navigation
          modules={[Pagination, Navigation]}
          breakpoints={{
            768: { slidesPerView: 2 },
          }}
          className="mb-16"
        >
          {beachPackages.map((pkg) => (
            <SwiperSlide key={pkg.id}>
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                {/* Package Image */}
                <div
                  className={`h-48 bg-gradient-to-br ${getImageGradient(
                    pkg.image
                  )} relative overflow-hidden`}
                >
                  <img src={pkg.image} alt={pkg.name} className="w-full h-full object-cover hover:scale-105 transition-all duration-300" />
                </div>

                {/* Package Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {pkg.name}
                  </h3>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className="w-4 h-4 text-yellow-400"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">
                      ({pkg.rating} Rating)
                    </span>
                  </div>
                  <div className="text-2xl font-bold text-gray-900 mb-4">
                    {pkg.price}/Person
                  </div>
                  <div className="flex gap-3">
                    <button className="flex items-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors">
                      {pkg.duration}
                    </button>
                    <button className="flex items-center gap-2 text-cyan-900 px-6 py-2 hover:bg-blue-700 rounded-full transition-colors flex-1 justify-center">
                        Book Now
                        <IoMdArrowRoundForward />
                    </button>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

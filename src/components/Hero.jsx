"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import { MdPinDrop } from "react-icons/md";
import { FaPersonWalkingLuggage } from "react-icons/fa6";
import { FaCalendarDays } from "react-icons/fa6";
import { FaSearch } from "react-icons/fa";
import { IoMdTime } from "react-icons/io";
import {
  HiArrowSmallDown,
  HiArrowSmallUp,
  HiArrowSmallRight,
} from "react-icons/hi2";
import apiService from "@/utils/api";
import { IMAGE_BASE_URL } from "@/utils/api";

export const Hero = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [destination, setDestination] = useState("");
  const [type, setType] = useState("");
  const [duration, setDuration] = useState("");
  const [showDestDropdown, setShowDestDropdown] = useState(false);
  const [showTypeDropdown, setShowTypeDropdown] = useState(false);
  const [showDurationDropdown, setShowDurationDropdown] = useState(false);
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

  // Extract unique destinations from tours
  const destinations = Array.from(
    new Set(
      tours.map((tour) => tour.location || tour.destination).filter(Boolean)
    )
  ).slice(0, 4);

  // Extract unique types from tours
  const types = Array.from(
    new Set(tours.map((tour) => tour.type || tour.category).filter(Boolean))
  ).slice(0, 4);

  const durations = ["1-3 days", "4-7 days", "8+ days"];

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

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
  const slides = [
    {
      id: 1,
      title: "Sandy and Salty Air",
      subtitle: "A Beach Escape",
      description:
        "Beaches offer so much to enjoy! From relaxing under the sun and building sandcastles to swimming, beach volleyball.",
      button: "Explore Tours",
      circles: [
        {
          label: "Travel Photography",
          gradient: "from-blue-400 to-purple-500",
        },
        { label: "Beach Relaxation", gradient: "from-pink-400 to-orange-500" },
      ],
    },
    {
      id: 2,
      title: "Mountain Peaks",
      subtitle: "Adventure Awaits",
      description:
        "Hike, explore, and breathe the fresh air of the great outdoors with breathtaking views.",
      button: "Start Hiking",
      circles: [
        { image: "/images/cartImg(1).jpg" },
        { image: "/images/cartImg(2).jpg" },
      ],
    },
    {
      id: 3,
      title: "City Nights",
      subtitle: "Urban Getaway",
      description:
        "Experience nightlife, food tours, and iconic cityscapes under the stars.",
      button: "Book Now",
      circles: [
        { label: "Nightlife", gradient: "from-purple-600 to-pink-500" },
        { label: "Food Tours", gradient: "from-orange-400 to-pink-600" },
      ],
    },
  ];
  const { title, subtitle, description, button, circles } = slides[activeIndex];

  // UI/UX сайжруулалт: илүү гоёмсог, интерактив, илүү тодорхой hover/focus, илүү их анимэйшн, илүү ойлгомжтой dropdown-ууд, илүү тод navigation, илүү их мэдээлэлтэй картууд, илүү гоё scroll-to-top товч

  return (
    <div>
      <div className="relative min-h-screen overflow-hidden">
        {/* Background Image + Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/bg.jpg"
            alt="hero-bg"
            className="w-full h-full object-cover brightness-75"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-orange-400/70 via-pink-500/60 to-purple-700/80" />
        </div>

        {/* Search Bar */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] md:w-4/6 z-20">
          <div className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-2xl border border-cyan-200 flex flex-wrap md:flex-nowrap items-center justify-between px-4 md:px-8 py-4 gap-4">
            {/* Booked People */}
            <div className="flex items-center space-x-2">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full border-2 border-white bg-gradient-to-br from-blue-400 to-blue-600 shadow-md"></div>
                <div className="w-8 h-8 rounded-full border-2 border-white bg-gradient-to-br from-green-400 to-green-600 shadow-md"></div>
                <div className="w-8 h-8 rounded-full border-2 border-white bg-gradient-to-br from-purple-400 to-purple-600 shadow-md"></div>
              </div>
              <span className="text-sm text-gray-700 font-semibold">
                2k+ хүн захиалсан
              </span>
            </div>

            {/* Destination Dropdown */}
            <div className="relative flex items-center space-x-2 text-gray-700">
              <MdPinDrop className="w-8 h-8 text-cyan-500" />
              <div className="flex flex-col">
                <span className="text-xs text-gray-400">Очих газар</span>
                <button
                  className="text-sm font-semibold flex items-center gap-1 focus:outline-none"
                  onClick={() => {
                    setShowDestDropdown((v) => !v);
                    setShowTypeDropdown(false);
                    setShowDurationDropdown(false);
                  }}
                >
                  {destination || "Сонгох ▼"}
                </button>
                {showDestDropdown && (
                  <div className="absolute top-12 left-0 w-44 bg-white rounded-lg shadow-lg z-30 border border-gray-100 animate-fade-in">
                    {destinations.map((d) => (
                      <div
                        key={d}
                        className="px-4 py-2 hover:bg-cyan-100 cursor-pointer text-gray-700"
                        onClick={() => {
                          setDestination(d);
                          setShowDestDropdown(false);
                        }}
                      >
                        {d}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Type Dropdown */}
            <div className="relative flex items-center space-x-2 text-gray-700">
              <FaPersonWalkingLuggage className="w-8 h-8 text-cyan-500" />
              <div className="flex flex-col">
                <span className="text-xs text-gray-400">Төрөл</span>
                <button
                  className="text-sm font-semibold flex items-center gap-1 focus:outline-none"
                  onClick={() => {
                    setShowTypeDropdown((v) => !v);
                    setShowDestDropdown(false);
                    setShowDurationDropdown(false);
                  }}
                >
                  {type || "Сонгох ▼"}
                </button>
                {showTypeDropdown && (
                  <div className="absolute top-12 left-0 w-44 bg-white rounded-lg shadow-lg z-30 border border-gray-100 animate-fade-in">
                    {types.map((t) => (
                      <div
                        key={t}
                        className="px-4 py-2 hover:bg-cyan-100 cursor-pointer text-gray-700"
                        onClick={() => {
                          setType(t);
                          setShowTypeDropdown(false);
                        }}
                      >
                        {t}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Duration Dropdown */}
            <div className="relative flex items-center space-x-2 text-gray-700">
              <IoMdTime className="w-8 h-8 text-cyan-500" />
              <div className="flex flex-col">
                <span className="text-xs text-gray-400">Хугацаа</span>
                <button
                  className="text-sm font-semibold flex items-center gap-1 focus:outline-none"
                  onClick={() => {
                    setShowDurationDropdown((v) => !v);
                    setShowDestDropdown(false);
                    setShowTypeDropdown(false);
                  }}
                >
                  {duration || "Сонгох ▼"}
                </button>
                {showDurationDropdown && (
                  <div className="absolute top-12 left-0 w-44 bg-white rounded-lg shadow-lg z-30 border border-gray-100 animate-fade-in">
                    {durations.map((d) => (
                      <div
                        key={d}
                        className="px-4 py-2 hover:bg-cyan-100 cursor-pointer text-gray-700"
                        onClick={() => {
                          setDuration(d);
                          setShowDurationDropdown(false);
                        }}
                      >
                        {d}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Search Button */}
            <button className="bg-gradient-to-r from-cyan-600 to-blue-500 hover:from-cyan-700 hover:to-blue-700 text-white px-8 py-3 rounded-full flex items-center space-x-2 shadow-lg transition-all duration-200 focus:ring-2 focus:ring-cyan-400">
              <FaSearch className="w-5 h-5 text-white" />
              <span>Хайх</span>
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="relative z-10 pt-24 min-h-screen flex flex-col lg:flex-row transition-all duration-700">
          {/* Left Content */}
          <div className="flex-1 flex items-center justify-center lg:justify-start px-6 md:px-16 lg:px-32">
            <div className="max-w-2xl text-white animate-fade-in-up">
              <div className="w-4 h-4 bg-blue-400 rounded-full mb-6 shadow-lg animate-pulse"></div>
              <h1 className="text-4xl lg:text-6xl font-extrabold leading-tight mb-6 drop-shadow-lg">
                {title} <br />
                <span className="text-blue-200">{subtitle}</span>
              </h1>
              <p className="text-lg lg:text-xl mb-8 text-gray-200 leading-relaxed drop-shadow">
                {description}
              </p>
              <a
                href="/card"
                className="bg-white text-gray-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors flex items-center gap-3 shadow-lg focus:ring-2 focus:ring-blue-400"
              >
                {button}
                <HiArrowSmallRight className="w-5 h-5 text-gray-900" />
              </a>
            </div>
          </div>

          {/* Right Content */}
          <div className="hidden lg:flex flex-1 items-center justify-center relative">
            <div className="relative">
              {/* First Circle */}
              <div className="w-80 h-96 rounded-full overflow-hidden border-4 border-white/30 shadow-2xl relative z-10 bg-gradient-to-br from-blue-400/60 to-purple-500/60 flex items-center justify-center animate-fade-in">
                {circles[0].image ? (
                  <img
                    src={circles[0].image}
                    alt="circle"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center h-full">
                    <span className="text-xl font-bold text-white drop-shadow">
                      {circles[0].label}
                    </span>
                  </div>
                )}
              </div>
              {/* Second Circle */}
              <div className="w-72 h-80 rounded-full overflow-hidden border-4 border-white/30 shadow-2xl absolute -bottom-10 -left-60 z-20 bg-gradient-to-br from-pink-400/60 to-orange-400/60 flex items-center justify-center animate-fade-in delay-100">
                {circles[1].image ? (
                  <img
                    src={circles[1].image}
                    alt="circle"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center h-full">
                    <span className="text-xl font-bold text-white drop-shadow">
                      {circles[1].label}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="hidden lg:flex flex-col items-center justify-center space-y-6 pr-28">
            <button
              onClick={prevSlide}
              className="w-10 h-10 bg-white/30 rounded-full flex items-center justify-center hover:bg-blue-400/80 transition-colors shadow-lg focus:ring-2 focus:ring-blue-400"
              aria-label="Өмнөх слайд"
            >
              <HiArrowSmallUp className="w-8 h-8 text-white" />
            </button>
            <div className="flex flex-col items-center gap-3">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-4 h-4 rounded-full border-2 border-white transition-all duration-200 ${
                    activeIndex === index
                      ? "bg-blue-400 scale-125 shadow-lg"
                      : "bg-white/50 hover:bg-blue-200"
                  }`}
                  aria-label={`Слайд ${index + 1}`}
                ></button>
              ))}
            </div>
            <button
              onClick={nextSlide}
              className="w-10 h-10 bg-white/30 rounded-full flex items-center justify-center hover:bg-blue-400/80 transition-colors shadow-lg focus:ring-2 focus:ring-blue-400"
              aria-label="Дараагийн слайд"
            >
              <HiArrowSmallDown className="w-8 h-8 text-white" />
            </button>
          </div>
        </div>
      </div>

      {/* Tour Categories Section */}
      <section className="py-24 relative bg-gradient-to-b from-white via-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-blue-500 uppercase tracking-wider mb-2 animate-fade-in">
              Guides
            </p>
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
              <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 drop-shadow animate-fade-in-up">
                Guides Introduction
              </h2>
            </div>
          </div>

          {/* Tour Cards */}
          <div className="relative">
            <div className="flex gap-8 overflow-x-auto pb-4 scrollbar-hide">
              {tourCategories.map((tour, index) => (
                <div
                  key={tour.id}
                  className={`flex-shrink-0 w-80 cursor-pointer group transition-transform duration-300 hover:-translate-y-2`}
                  onClick={() => setActiveSlide(index)}
                >
                  <div className="relative">
                    {/* Circular Image */}
                    <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-blue-100 shadow-xl group-hover:shadow-2xl transition-all duration-300">
                      <div className="w-full h-full bg-gradient-to-br from-blue-200 via-white to-blue-100 flex items-center justify-center relative">
                        <img
                          src={tour.image}
                          alt={tour.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-all duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-all duration-300"></div>
                      </div>
                    </div>
                    {/* Card Content */}
                    <div className="mt-6 text-center">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                        {tour.name}
                      </h3>
                      <p className="text-gray-500 text-sm mb-2">
                        {tour.description}
                      </p>
                      <a
                        href="/guides"
                        className="text-blue-500 hover:text-blue-700 font-medium text-sm transition-colors underline underline-offset-2"
                      >
                        Дэлгэрэнгүй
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
                className={`w-4 h-4 rounded-full border-2 border-blue-300 transition-all duration-300 ${
                  index === activeSlide
                    ? "bg-blue-500 scale-125 shadow-lg"
                    : "bg-gray-200 hover:bg-blue-200"
                }`}
                aria-label={`Ангилал ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Scroll to Top Button */}
        <div className="fixed bottom-24 right-8 z-40 animate-fade-in">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="w-14 h-14 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full flex items-center justify-center hover:scale-110 hover:from-blue-500 hover:to-cyan-600 transition-all shadow-2xl border-4 border-white focus:ring-2 focus:ring-blue-400"
            aria-label="Дээш очих"
          >
            <svg
              className="w-7 h-7 text-white"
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
    </div>
  );
};

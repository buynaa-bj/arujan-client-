"use client";
import Image from "next/image";
import { useState } from "react";
import { MdPinDrop } from "react-icons/md";
import { FaPersonWalkingLuggage } from "react-icons/fa6";
import { FaCalendarDays } from "react-icons/fa6";
import { FaSearch } from "react-icons/fa";
import { IoMdTime } from "react-icons/io";
import { HiArrowSmallDown , HiArrowSmallUp , HiArrowSmallRight , HiArrowSmallLeft } from "react-icons/hi2";




export const Hero = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  
  
  const tourCategories = [
    {
      id: 1,
      name: "Bondi Beach",
      image: "/images/cartImg(1).jpg",
      description: "Iconic Australian beach with city views"
    },
    {
      id: 2,
      name: "Copacabana Beach",
      image: "/images/cartImg(2).jpg", 
      description: "Famous Brazilian beach with vibrant culture"
    },
    {
      id: 3,
      name: "Maldives Beach",
      image: "/images/cartImg(3).jpg",
      description: "Paradise islands with crystal clear waters"
    },
    {
      id: 4,
      name: "Maldives Beach",
      image: "/images/cartImg(4).jpg",
      description: "Luxury beach resorts and white sand"
    },
    {
      id: 5,
      name: "Boulders Beach",
      image: "/images/cartImg(5).jpg",
      description: "South African beach with penguin colonies"
    }
  ];
  const slides = [
    {
      id: 1,
      title: "Sandy and Salty Air",
      subtitle: "A Beach Escape",
      description:
        "Beaches offer so much to enjoy! From relaxing under the sun and building sandcastles to swimming, beach volleyball.",
      button: "Explore Tours",

      circles: [
        { label: "Travel Photography", gradient: "from-blue-400 to-purple-500" },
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
  const { title, subtitle, description, button, circles } =
    slides[activeIndex]; 
  
  const getImageGradient = (imageType) => {
    switch(imageType) {
      case 'bondi':
        return 'from-blue-400 via-blue-500 to-blue-600';
      case 'copacabana':
        return 'from-yellow-400 via-orange-500 to-red-500';
      case 'maldives1':
        return 'from-cyan-300 via-blue-400 to-blue-500';
      case 'maldives2':
        return 'from-teal-300 via-cyan-400 to-blue-500';
      case 'boulders':
        return 'from-gray-400 via-gray-500 to-gray-600';
      default:
        return 'from-blue-400 to-blue-600';
    }
  };
  return (
    <div>
    <div className="relative min-h-screen  overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="w-full h-full bg-gradient-to-br from-orange-400 via-pink-500 to-purple-600">   
          <img src="/images/bg.jpg" alt="hero-bg" className="w-full h-full object-cover" />       
        </div>
      </div>
      <div className="absolute bottom-0 left-1/2  -translate-x-1/2 -translate-y-1/2 w-[80%] lg:w-4/6 z-20">
        <div className="bg-white rounded-full shadow-lg border border-cyan-200 flex items-center justify-between px-6 py-4">
          
          <div className="flex items-center space-x-2">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full border-2 border-white bg-gradient-to-br from-blue-400 to-blue-600"></div>
              <div className="w-8 h-8 rounded-full border-2 border-white bg-gradient-to-br from-green-400 to-green-600"></div>
              <div className="w-8 h-8 rounded-full border-2 border-white bg-gradient-to-br from-purple-400 to-purple-600"></div>
            </div>
            <span className="text-sm text-gray-600 font-medium">2k+ people Booked</span>
          </div>

          <div className="flex items-center space-x-2 text-gray-600">
          <MdPinDrop className="w-10 h-10 text-cyan-500" />
            <div className="flex flex-col">
              <span className=" text-sm text-gray-400">Destination</span>
            <span className=" text-sm font-semibold">Select Destination ▼</span>
            </div>
          </div>

          <div className="flex items-center space-x-2 text-gray-600">
          <FaPersonWalkingLuggage className="w-10 h-10 text-cyan-500" />
          <div className="flex flex-col">
            <span className=" text-sm text-gray-400">Type</span>
            <span className="text-sm font-semibold">Adventure ▼</span>
            </div>
          </div>

          <div className="flex items-center space-x-2 text-gray-600">
          <IoMdTime className="w-10 h-10 text-cyan-500" />
          <div className="flex flex-col">
            <span className="text-sm text-gray-400">Duration</span>
            <span className="text-sm font-semibold ">Duration ▼</span>
            </div>
          </div>

          <button className="bg-cyan-900 hover:bg-cyan-800 text-white px-6 py-3 rounded-full flex items-center space-x-2">
          <FaSearch className="w-5 h-5 text-cyan-500" />
            <span>Search</span>
          </button>
        </div>
      </div>


      {/* Main Content */}
      {/* slider content */}

      <div className="relative z-10 pt-16 min-h-screen flex transition-all duration-700">
      {/* Left Content */}
      <div className="flex-1 flex items-center justify-center lg:justify-start px-16 lg:px-32">
        <div className="max-w-2xl text-white">
          <div className="w-3 h-3 bg-blue-400 rounded-full mb-6"></div>
          <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
            {title} <br />
            <span className="text-blue-300">{subtitle}</span>
          </h1>
          <p className="text-lg lg:text-xl mb-8 text-gray-200 leading-relaxed">
            {description}
          </p>
          <button className="bg-white text-gray-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors flex items-center gap-3">
            {button}
            <HiArrowSmallRight className="w-5 h-5 text-gray-900" />
          </button>
        </div>
      </div>

      {/* Right Content */}
      <div className="hidden lg:flex flex-1 items-center justify-center relative">
        <div className="relative">
          {/* First Circle */}
          <div
            className={`w-80 h-96 rounded-full overflow-hidden border-4 border-white/30 shadow-2xl relative z-10`}
          >
            <div
              className={`w-full h-full bg-gradient-to-br ${circles[0].image} flex items-center justify-center`}
            >
              <div className="text-center text-white">
                
              </div>
            </div>
          </div>

          {/* Second Circle */}
          <div
            className={`w-72 h-80 rounded-full overflow-hidden border-4 border-white/30 shadow-2xl absolute -bottom-10 -left-60 z-20`}
          >
            <div
              className={`w-full h-full bg-gradient-to-br ${circles[1].image} flex items-center justify-center`}
            >
              <div className="text-center text-white">
                <img src="/images/cartImg(2).jpg" alt="circle" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="hidden lg:flex flex-col items-center justify-center space-y-6 pr-28">
        <button
          onClick={prevSlide}
          className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
        >
          
          <HiArrowSmallUp className="w-8 h-8 text-white" />
        </button>
        <div className="flex flex-col items-center gap-3 ">
    {slides.map((_, index) => (
      <button
        key={index}
        onClick={() => setActiveIndex(index)}
        className={`w-3 h-3 rounded-full transition-all ${
          activeIndex === index ? "bg-blue-400 scale-125" : "bg-white/50"
        }`}
      ></button>
    ))}
  </div>
        <button
          onClick={nextSlide}
          className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
        >
          <HiArrowSmallDown className="w-8 h-8 text-white" />
        </button>
      </div>
    </div>

      
      {/* Top Filter Bar */}

</div>
<section className="py-20  relative">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 ">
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
                  <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-blue-100 shadow-lg  ">
                    <div className={`w-full h-full bg-gradient-to-br ${tour.image} flex items-center justify-center relative`}>
                      <img src={tour.image} alt="circle" className="w-full h-full object-cover hover:scale-105 transition-all duration-300" />
                    </div>
                  </div>
                  
                  {/* Card Content */}
                  <div className="mt-6 text-center">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {tour.name}
                    </h3>
                    <a 
                      href="#" 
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
        <div className="flex justify-center  mt-12 space-x-3">
          {tourCategories.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === activeSlide 
                  ? 'bg-blue-400 scale-125' 
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Scroll to Top Button */}
      <div className="fixed bottom-24 right-8 z-40">
  <button 
    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    className="w-12 h-12 bg-blue-400 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors shadow-lg"
  >
    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
    </svg>
  </button>
</div>

    </section>
    </div>
  );
}

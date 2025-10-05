"use client";
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Scroll event-ээр navbar-ийн bg харуулах эсэхийг шийднэ
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Navigation items
  const leftNav = [
    { name: "Нүүр", href: "#" },
    { name: "Аялалууд", href: "#" },
    { name: "Бидний тухай", href: "#" },
    { name: "Үнэ", href: "#" },
  ];
  const rightNav = [
    { name: "Сэтгэгдэл", href: "#" },
    { name: "Холбоо барих", href: "#" },
    { name: "Мэдээ", href: "#" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
        ${scrolled
          ? "bg-gradient-to-b from-black/70 via-black/30 to-transparent backdrop-blur-lg shadow-lg"
          : "bg-transparent shadow-none backdrop-blur-none"
        }`
      }
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Зүүн талын навигаци */}
          <div className="hidden md:flex items-center space-x-4">
            {leftNav.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="relative px-3 py-2 text-white font-medium rounded-lg hover:bg-blue-500/20 hover:text-blue-300 transition-all duration-200 group"
              >
                <span>{item.name}</span>
                <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-blue-400 transition-all group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* Лого */}
          <div className="flex items-center">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-tr from-blue-400 to-blue-600 rounded-full flex items-center justify-center shadow-lg">
                  <div className="w-7 h-7 bg-white rounded-full flex items-center justify-center">
                    <div className="w-4 h-4 bg-blue-400 rounded-full relative">
                      <div className="absolute top-0.5 left-0.5 w-1.5 h-1.5 bg-white rounded-full"></div>
                      <div className="absolute top-2 right-0.5 w-1 h-1 bg-white rounded-full"></div>
                    </div>
                  </div>
                </div>
                <div className="absolute -top-1.5 -right-1.5 w-4 h-4 border-2 border-white rounded-full bg-blue-400/30"></div>
              </div>
              <div className="text-white select-none">
                <div className="text-2xl font-extrabold tracking-tight drop-shadow">Tourm</div>
                <div className="text-xs text-blue-200 font-medium">Explore World</div>
              </div>
            </div>
          </div>

          {/* Баруун талын навигаци */}
          <div className="hidden md:flex items-center space-x-4">
            {rightNav.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="relative px-3 py-2 text-white font-medium rounded-lg hover:bg-blue-500/20 hover:text-blue-300 transition-all duration-200 group"
              >
                <span>{item.name}</span>
                <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-blue-400 transition-all group-hover:w-full"></span>
              </a>
            ))}
            <button
              className="ml-2 p-2 rounded-full bg-blue-500/20 hover:bg-blue-500/40 text-white hover:text-blue-200 transition-all duration-200 shadow"
              aria-label="Дэлгэрэнгүй"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
              </svg>
            </button>
          </div>

          {/* Гар утасны цэс товч */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-lg text-white hover:bg-blue-500/20 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
              aria-label="Цэс нээх"
            >
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      {/* Гар утасны цэс */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-black/90 backdrop-blur-lg shadow-lg py-6 px-4 animate-fade-in-down">
          <div className="flex flex-col space-y-4">
            {[...leftNav, ...rightNav].map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block px-4 py-3 rounded-lg text-white text-lg font-medium hover:bg-blue-500/30 hover:text-blue-200 transition-all duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <button
              className="mt-2 w-full flex items-center justify-center px-4 py-3 rounded-lg bg-blue-500/20 hover:bg-blue-500/40 text-white hover:text-blue-200 transition-all duration-200"
              aria-label="Дэлгэрэнгүй"
              onClick={() => setIsMenuOpen(false)}
            >
              <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
              </svg>
              Дэлгэрэнгүй
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

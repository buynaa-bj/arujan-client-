"use client";
import React, { useState, useEffect } from "react";
import {
  FiShoppingCart,
  FiHeart,
  FiEye,
  FiStar,
  FiMapPin,
  FiCalendar,
  FiUsers,
  FiClock,
  FiArrowLeft,
  FiArrowRight,
  FiFilter,
  FiSearch,
} from "react-icons/fi";
import Link from "next/link";
import Image from "next/image";
import apiService from "@/utils/api";
import { IMAGE_BASE_URL } from "@/utils/api";

const CardPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [likedItems, setLikedItems] = useState(new Set());
  const [tourCards, setTourCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTours = async () => {
      try {
        setLoading(true);
        const tours = await apiService.getTours();
        setTourCards(tours);
      } catch (err) {
        setError("Аяллын мэдээлэл авахад алдаа гарлаа");
        console.error("Tours fetch error:", err);
        // Fallback to static data if API fails
        setTourCards([
          {
            id: 1,
            name: "Алтайн уулсын аялал",
            description: "Алтайн уулсын гайхамшигт байгалийг судлаарай",
            image: "/images/cartImg(1).jpg",
            price: 1200,
            duration: "7 хоног",
            difficulty: "Дунд",
            participants: "2-8 хүн",
            rating: 4.8,
            reviews: 124,
            category: "mountain",
            highlights: [
              "Алтайн цагаан оргилууд",
              "Малчдын гэр",
              "Уламжлалт соёл",
            ],
          },
          {
            id: 2,
            name: "Говийн цөлийн адал явдал",
            description: "Говийн цөлийн өргөн уудам тэнгэрийг мэдрээрэй",
            image: "/images/cartImg(2).jpg",
            price: 980,
            duration: "5 хоног",
            difficulty: "Амархан",
            participants: "1-6 хүн",
            rating: 4.6,
            reviews: 89,
            category: "desert",
            highlights: ["Хонгорын элс", "Баянзаг", "Тэмээний аялал"],
          },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchTours();
  }, []);

  const categories = [
    { id: "all", name: "Бүгд", icon: FiEye },
    { id: "mountain", name: "Уулын аялал", icon: FiMapPin },
    { id: "desert", name: "Цөлийн аялал", icon: FiStar },
    { id: "lake", name: "Нуурын аялал", icon: FiHeart },
    { id: "cultural", name: "Соёлын аялал", icon: FiUsers },
    { id: "nature", name: "Байгалийн аялал", icon: FiCalendar },
  ];

  const toggleLike = (id) => {
    const newLikedItems = new Set(likedItems);
    if (newLikedItems.has(id)) {
      newLikedItems.delete(id);
    } else {
      newLikedItems.add(id);
    }
    setLikedItems(newLikedItems);
  };

  const filteredCards = tourCards.filter((card) => {
    const matchesCategory =
      selectedCategory === "all" || card.category === selectedCategory;
    const matchesSearch =
      (card.title || card.name || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      (card.description || "").toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Ачааллаж байна...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-sky-900 via-sky-800 to-teal-800 py-20">
        <div className="absolute inset-0 opacity-20">
          <div
            className="w-full h-full"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20px 20px, rgba(255,255,255,.15) 1.5px, transparent 1.5px), radial-gradient(circle at 60px 60px, rgba(255,255,255,.15) 1.5px, transparent 1.5px)",
              backgroundSize: "160px 160px",
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-6">
            <Link
              href="/"
              className="inline-flex items-center space-x-2 text-sky-200 hover:text-white transition-colors"
            >
              <FiArrowLeft className="w-5 h-5" />
              <span>Нүүр хуудас</span>
            </Link>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Аялалын картууд
          </h1>
          <p className="text-xl text-sky-100 max-w-3xl mx-auto leading-relaxed">
            Монголын гайхамшигт газруудыг судлах боломжтой аялалын багцууд
          </p>
        </div>
      </section>

      {/* Filter and Search Section */}
      <section className="py-8 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Аялал хайх..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent"
              />
            </div>

            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => {
                const IconComponent = category.icon;
                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full transition-colors ${
                      selectedCategory === category.id
                        ? "bg-sky-600 text-white"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    <IconComponent className="w-4 h-4" />
                    {category.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Cards Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCards.map((card) => (
              <div
                key={card.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={
                      card.image
                        ? IMAGE_BASE_URL + card.image
                        : "/images/bg.jpg"
                    }
                    alt={card.title || card.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <button
                      onClick={() => toggleLike(card.id)}
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                        likedItems.has(card.id)
                          ? "bg-red-500 text-white"
                          : "bg-white/80 text-gray-600 hover:bg-white"
                      }`}
                    >
                      <FiHeart
                        className={`w-5 h-5 ${
                          likedItems.has(card.id) ? "fill-current" : ""
                        }`}
                      />
                    </button>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-sky-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      ₮{card.price || card.cost || "0"}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center gap-1">
                      <FiStar className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-semibold">
                        {card.rating || 4.5}
                      </span>
                    </div>
                    <span className="text-sm text-gray-500">
                      ({card.reviews || 0} үнэлгээ)
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-sky-600 transition-colors">
                    {card.title || card.name}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {card.description || card.content}
                  </p>

                  {/* Details */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <FiClock className="w-4 h-4" />
                      <span>{card.duration || "7 хоног"}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <FiUsers className="w-4 h-4" />
                      <span>{card.participants || "2-8 хүн"}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <FiMapPin className="w-4 h-4" />
                      <span>Хүндрэл: {card.difficulty || "Дунд"}</span>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="mb-6">
                    <div className="flex flex-wrap gap-1">
                      {(card.highlights || card.features || [])
                        .slice(0, 2)
                        .map((highlight, index) => (
                          <span
                            key={index}
                            className="text-xs bg-sky-50 text-sky-700 px-2 py-1 rounded-full"
                          >
                            {highlight}
                          </span>
                        ))}
                      {(card.highlights || card.features || []).length > 2 && (
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                          +{(card.highlights || card.features || []).length - 2}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3">
                    <Link
                      href={`/tour/${card.id}`}
                      className="flex-1 bg-sky-600 text-white py-3 px-4 rounded-xl font-semibold hover:bg-sky-700 transition-colors text-center"
                    >
                      Дэлгэрэнгүй
                    </Link>
                    <Link
                      href="/order"
                      className="flex items-center justify-center w-12 h-12 border-2 border-sky-600 text-sky-600 rounded-xl hover:bg-sky-600 hover:text-white transition-colors"
                    >
                      <FiShoppingCart className="w-5 h-5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* No Results */}
          {filteredCards.length === 0 && (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <FiSearch className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Илэрц олдсонгүй
              </h3>
              <p className="text-gray-600 mb-6">
                Таны хайлтад тохирох аялал олдсонгүй. Өөр түлхүүр үг ашиглан
                дахин хайж үзээрэй.
              </p>
              <button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("all");
                }}
                className="bg-sky-600 text-white px-6 py-3 rounded-xl hover:bg-sky-700 transition-colors"
              >
                Бүх аялал харах
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Та өөрийн хүссэн аялалаа олсон уу?
          </h2>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Хэрэв танд тохирох аялал олдоогүй бол бидэнтэй холбогдоод хувийн
            аялалын төлөвлөгөө гаргуулаарай
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-sky-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-sky-700 transition-colors"
            >
              Холбогдох
            </Link>
            <Link
              href="/custom-tour"
              className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-slate-900 transition-colors"
            >
              Хувийн аялал
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CardPage;

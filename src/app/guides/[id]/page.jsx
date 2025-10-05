"use client";
import React, { useState } from "react";
import {
  FiBookmark,
  FiShare2,
  FiHeart,
  FiDownload,
  FiEye,
  FiClock,
  FiCalendar,
  FiMapPin,
  FiStar,
  FiPhone,
  FiMail,
  FiGlobe,
} from "react-icons/fi";
import { MdVerified, MdLanguage } from "react-icons/md";
import { useRouter } from "next/navigation";

const GuideDetailPage = ({ params }) => {
  const router = useRouter();
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  // Жишээ өгөгдөл - Guide-ийн мэдээлэл
  const guide = {
    id: params.id,
    name: "Батбаяр Доржийн",
    title: "Монгол Орны Мэргэжлийн Аялалын Хөтөч",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    coverImage:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=400&fit=crop",
    rating: 4.9,
    reviewCount: 127,
    experienceYears: 8,
    totalTours: 245,
    languages: ["Монгол", "Англи", "Хятад", "Орос"],
    specialties: [
      "Алтайн аялал",
      "Говийн аялал",
      "Соёлын аялал",
      "Адал явдалт аялал",
    ],
    location: "Улаанбаатар, Монгол",
    joinedDate: "2016-03-15",
    verified: true,
    description:
      "Би 8 жилийн турш Монгол орны гайхамшигт газруудыг танилцуулж ирсэн мэргэжлийн хөтөч юм. Миний зорилго бол та бүхэнд Монголын байгаль, соёлыг бүрэн дүүрэн мэдрүүлэх явдал юм. Алтайн цагаан оргилоос эхлээд Говийн алтан элсэн дүнзэх хүртэл, Монголын бүх нууцыг танд нээж үзүүлэх болно.",
    achievements: [
      "Шилдэг аялалын хөтөч 2023",
      "Аюулгүй байдлын сертификат",
      "Эхний тусламжийн сургалт",
      "Байгаль хамгаалах сургалт",
    ],
    contact: {
      phone: "+976 9999-9999",
      email: "batbayar@guide.mn",
      website: "www.mongolguide.mn",
    },
    stats: {
      views: 12847,
      likes: 892,
      bookmarks: 234,
    },
    upcomingTours: [
      {
        id: 1,
        title: "Алтай Таван Богд",
        date: "2024-06-15",
        duration: "7 хоног",
        price: "₮850,000",
        image:
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop",
      },
      {
        id: 2,
        title: "Говийн Адал Явдал",
        date: "2024-07-20",
        duration: "5 хоног",
        price: "₮650,000",
        image:
          "https://images.unsplash.com/photo-1464822759844-d150baec0494?w=300&h=200&fit=crop",
      },
    ],
  };

  const tabs = [
    { id: "overview", label: "Ерөнхий мэдээлэл", icon: FiEye },
    { id: "tours", label: "Аяллууд", icon: FiMapPin },
    { id: "reviews", label: "Сэтгэгдэл", icon: FiStar },
    { id: "contact", label: "Холбоо барих", icon: FiPhone },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Cover Image */}
      <div className="relative h-80 lg:h-96 overflow-hidden">
        <img
          src={guide.coverImage}
          alt="Cover"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="absolute top-6 left-6 bg-white/20 backdrop-blur-sm z-50 text-white p-3 rounded-full hover:bg-white/30 transition-all"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        {/* Action Buttons */}
        <div className="absolute top-6 right-6 flex gap-3">
          <button
            onClick={() => setIsBookmarked(!isBookmarked)}
            className={`p-3 rounded-full backdrop-blur-sm transition-all ${
              isBookmarked
                ? "bg-blue-500 text-white"
                : "bg-white/20 text-white hover:bg-white/30"
            }`}
          >
            <FiBookmark className="w-5 h-5" />
          </button>
          <button className="bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-all">
            <FiShare2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-10">
        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden mb-8">
          <div className="p-8">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Avatar & Basic Info */}
              <div className="flex flex-col items-center lg:items-start">
                <div className="relative">
                  <img
                    src={guide.avatar}
                    alt={guide.name}
                    className="w-32 h-32 rounded-2xl object-cover border-4 border-white shadow-lg"
                  />
                  {guide.verified && (
                    <div className="absolute -bottom-2 -right-2 bg-blue-500 text-white p-2 rounded-full">
                      <MdVerified className="w-5 h-5" />
                    </div>
                  )}
                </div>

                <div className="mt-6 text-center lg:text-left">
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    {guide.name}
                  </h1>
                  <p className="text-lg text-blue-600 font-medium mb-4">
                    {guide.title}
                  </p>

                  {/* Stats */}
                  <div className="flex flex-wrap gap-6 justify-center lg:justify-start">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900">
                        {guide.rating}
                      </div>
                      <div className="text-sm text-gray-500">Үнэлгээ</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900">
                        {guide.experienceYears}
                      </div>
                      <div className="text-sm text-gray-500">
                        Жилийн туршлага
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900">
                        {guide.totalTours}
                      </div>
                      <div className="text-sm text-gray-500">Аялал</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Main Info */}
              <div className="flex-1">
                <div className="flex flex-wrap gap-4 mb-6">
                  <div className="flex items-center gap-2 text-gray-600">
                    <FiMapPin className="w-4 h-4" />
                    <span className="text-sm">{guide.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <FiCalendar className="w-4 h-4" />
                    <span className="text-sm">
                      Нэгдсэн: {new Date(guide.joinedDate).getFullYear()}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <FiStar className="w-4 h-4 text-yellow-500" />
                    <span className="text-sm">
                      {guide.reviewCount} сэтгэгдэл
                    </span>
                  </div>
                </div>

                <p className="text-gray-700 leading-relaxed mb-6">
                  {guide.description}
                </p>

                {/* Languages */}
                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <MdLanguage className="w-4 h-4" />
                    Хэлнүүд
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {guide.languages.map((lang, idx) => (
                      <span
                        key={idx}
                        className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Specialties */}
                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">
                    Мэргэшсэн чиглэл
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {guide.specialties.map((specialty, idx) => (
                      <span
                        key={idx}
                        className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4">
                  <button className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-all flex items-center gap-2 shadow-lg hover:shadow-xl">
                    <FiPhone className="w-4 h-4" />
                    Холбоо барих
                  </button>
                  <button
                    onClick={() => setIsLiked(!isLiked)}
                    className={`px-6 py-3 rounded-xl transition-all flex items-center gap-2 ${
                      isLiked
                        ? "bg-red-500 text-white shadow-lg"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    <FiHeart
                      className={`w-4 h-4 ${isLiked ? "fill-current" : ""}`}
                    />
                    {isLiked ? "Дуртай" : "Дуртай болгох"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          <div className="border-b border-gray-200">
            <nav className="flex overflow-x-auto">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-6 py-4 text-sm font-medium whitespace-nowrap transition-all ${
                      activeTab === tab.id
                        ? "text-blue-600 border-b-2 border-blue-600 bg-blue-50"
                        : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="p-8">
            {activeTab === "overview" && (
              <div className="space-y-8">
                {/* Achievements */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    Амжилтууд
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {guide.achievements.map((achievement, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl border border-yellow-200"
                      >
                        <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                          <FiStar className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-gray-800 font-medium">
                          {achievement}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Stats */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    Статистик
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-xl text-white">
                      <FiEye className="w-8 h-8 mb-3" />
                      <div className="text-2xl font-bold">
                        {guide.stats.views.toLocaleString()}
                      </div>
                      <div className="text-blue-100">Үзсэн тоо</div>
                    </div>
                    <div className="bg-gradient-to-br from-red-500 to-red-600 p-6 rounded-xl text-white">
                      <FiHeart className="w-8 h-8 mb-3" />
                      <div className="text-2xl font-bold">
                        {guide.stats.likes}
                      </div>
                      <div className="text-red-100">Дуртай</div>
                    </div>
                    <div className="bg-gradient-to-br from-green-500 to-green-600 p-6 rounded-xl text-white">
                      <FiBookmark className="w-8 h-8 mb-3" />
                      <div className="text-2xl font-bold">
                        {guide.stats.bookmarks}
                      </div>
                      <div className="text-green-100">Хадгалсан</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "tours" && (
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-6">
                  Удахгүй болох аяллууд
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {guide.upcomingTours.map((tour) => (
                    <div
                      key={tour.id}
                      className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl overflow-hidden border border-gray-200 hover:shadow-lg transition-all"
                    >
                      <img
                        src={tour.image}
                        alt={tour.title}
                        className="w-full h-48 object-cover"
                      />
                      <div className="p-6">
                        <h4 className="text-lg font-bold text-gray-900 mb-2">
                          {tour.title}
                        </h4>
                        <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                          <div className="flex items-center gap-1">
                            <FiCalendar className="w-4 h-4" />
                            {tour.date}
                          </div>
                          <div className="flex items-center gap-1">
                            <FiClock className="w-4 h-4" />
                            {tour.duration}
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-xl font-bold text-blue-600">
                            {tour.price}
                          </span>
                          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                            Дэлгэрэнгүй
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "reviews" && (
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-6">
                  Сэтгэгдэлүүд
                </h3>
                <div className="text-center py-12 text-gray-500">
                  <FiStar className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <p>Сэтгэгдэлүүд удахгүй нэмэгдэх болно...</p>
                </div>
              </div>
            )}

            {activeTab === "contact" && (
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-6">
                  Холбоо барих
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="flex items-center gap-4 p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200">
                    <FiPhone className="w-8 h-8 text-blue-600" />
                    <div>
                      <div className="font-semibold text-gray-900">Утас</div>
                      <div className="text-blue-600">{guide.contact.phone}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-xl border border-green-200">
                    <FiMail className="w-8 h-8 text-green-600" />
                    <div>
                      <div className="font-semibold text-gray-900">И-мэйл</div>
                      <div className="text-green-600">
                        {guide.contact.email}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border border-purple-200">
                    <FiGlobe className="w-8 h-8 text-purple-600" />
                    <div>
                      <div className="font-semibold text-gray-900">Вэбсайт</div>
                      <div className="text-purple-600">
                        {guide.contact.website}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuideDetailPage;

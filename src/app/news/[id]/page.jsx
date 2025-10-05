"use client";
import React, { useState } from "react";
import {
  FiBookmark,
  FiShare2,
  FiHeart,
  FiEye,
  FiClock,
  FiCalendar,
  FiUser,
  FiTag,
  FiArrowLeft,
  FiArrowRight,
} from "react-icons/fi";
import { useRouter } from "next/navigation";

const NewsDetailPage = ({ params }) => {
  const router = useRouter();
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);

  // Sample news data
  const news = {
    id: params.id,
    title: "New Opportunities in Mongolia's Tourism Industry",
    subtitle: "Changes emerging in the tourism sector in 2024",
    content: `
      Mongolia's tourism industry has made significant progress and development in recent years. Nationwide, many projects are being implemented to improve tourism infrastructure and develop new travel destinations.

      In the first half of this year, the number of foreign tourists increased by 35% compared to the previous year. This shows that our country's scenic natural sites and cultural heritage monuments are gaining international recognition.

      Main directions of industry development:
      • Environmentally friendly tourism
      • Cultural tourism development
      • Digital technology integration
      • Professional human resource training

      Mongolia's tourism industry will face even more opportunities in the future. The government is pursuing policies to support this sector and aims to increase investment.
    `,
    author: {
      name: "B.Enkhbayar",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      role: "Tourism Specialist",
    },
    publishDate: "2024-01-15",
    readTime: "5 min",
    views: 1247,
    likes: 89,
    category: "Tourism",
    tags: ["tourism", "economy", "development", "Mongolia"],
    featuredImage:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=600&fit=crop",
    relatedNews: [
      {
        id: 2,
        title: "New Opportunities in Gobi Desert Tourism",
        image:
          "https://images.unsplash.com/photo-1464822759844-d150baec0494?w=300&h=200&fit=crop",
        date: "2024-01-10",
      },
      {
        id: 3,
        title: "Eco-tourism in the Altai Region",
        image:
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=300&h=200&fit=crop",
        date: "2024-01-08",
      },
      {
        id: 4,
        title: "Cultural Heritage Tourism in Mongolia",
        image:
          "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=300&h=200&fit=crop",
        date: "2024-01-05",
      },
    ],
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      {/* Hero Section */}
      <div className="relative h-96 lg:h-[500px] overflow-hidden">
        <img
          src={news.featuredImage}
          alt={news.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>

        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="absolute top-6 left-6 bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-all z-10"
        >
          <FiArrowLeft className="w-6 h-6" />
        </button>

        {/* Action Buttons */}
        <div className="absolute top-6 right-6 flex gap-3 z-10">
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

        {/* Title Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                {news.category}
              </span>
            </div>
            <h1 className="text-3xl lg:text-5xl font-bold text-white mb-4 leading-tight">
              {news.title}
            </h1>
            <p className="text-xl text-gray-200 mb-6">{news.subtitle}</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-10">
        {/* Article Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          {/* Article Meta */}
          <div className="p-8 border-b border-gray-100">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              {/* Author Info */}
              <div className="flex items-center gap-4">
                <img
                  src={news.author.avatar}
                  alt={news.author.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {news.author.name}
                  </h3>
                  <p className="text-sm text-gray-600">{news.author.role}</p>
                </div>
              </div>

              {/* Meta Info */}
              <div className="flex items-center gap-6 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <FiCalendar className="w-4 h-4" />
                  <span>{news.publishDate}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FiClock className="w-4 h-4" />
                  <span>{news.readTime} read</span>
                </div>
                <div className="flex items-center gap-2">
                  <FiEye className="w-4 h-4" />
                  <span>{news.views.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Article Content */}
          <div className="p-8">
            <div className="prose prose-lg max-w-none">
              {news.content.split("\n").map(
                (paragraph, index) =>
                  paragraph.trim() && (
                    <p
                      key={index}
                      className="mb-6 text-gray-700 leading-relaxed"
                    >
                      {paragraph.trim()}
                    </p>
                  )
              )}
            </div>

            {/* Tags */}
            <div className="mt-8 pt-6 border-t border-gray-100">
              <div className="flex items-center gap-2 mb-4">
                <FiTag className="w-4 h-4 text-gray-500" />
                <span className="text-sm font-medium text-gray-700">Tags:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {news.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm hover:bg-gray-200 transition-colors cursor-pointer"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Like & Share Actions */}
            <div className="mt-8 pt-6 border-t border-gray-100">
              <div className="flex items-center justify-between">
                <button
                  onClick={() => setIsLiked(!isLiked)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
                    isLiked
                      ? "bg-red-50 text-red-600 border border-red-200"
                      : "bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200"
                  }`}
                >
                  <FiHeart
                    className={`w-5 h-5 ${isLiked ? "fill-current" : ""}`}
                  />
                  <span>{news.likes + (isLiked ? 1 : 0)} likes</span>
                </button>

                <div className="flex items-center gap-3">
                  <button className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-full hover:bg-blue-100 transition-colors border border-blue-200">
                    <FiShare2 className="w-4 h-4" />
                    <span>Share</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related News */}
        <div className="mt-12 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            Related Articles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {news.relatedNews.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all cursor-pointer group"
                onClick={() => router.push(`/news/${item.id}`)}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <FiCalendar className="w-4 h-4" />
                    <span>{item.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsDetailPage;

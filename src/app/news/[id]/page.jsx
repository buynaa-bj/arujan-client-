"use client";
import React, { useState, useEffect } from "react";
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
import Link from "next/link";
import apiService from "@/utils/api";
import { IMAGE_BASE_URL } from "@/utils/api";

const NewsDetailPage = ({ params }) => {
  const router = useRouter();
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [news, setNews] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        const newsData = await apiService.getNewsItem(params.id);
        setNews(newsData.data.data);
      } catch (err) {
        setError("Мэдээллийн мэдээлэл авахад алдаа гарлаа");
        console.error("News fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchNews();
    }
  }, [params.id]);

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

  if (error || !news) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Алдаа</h1>
          <p className="text-gray-600">
            {error || "Мэдээллийн мэдээлэл олдсонгүй"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      {/* Hero Section */}
      <div className="relative h-96 lg:h-[500px] overflow-hidden">
        <img
          src={
            news.featuredImage
              ? IMAGE_BASE_URL + news.featuredImage
              : news.image
              ? IMAGE_BASE_URL + news.image
              : "/images/bg.jpg"
          }
          alt={news.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>

        {/* Back Button */}
        <div className="absolute top-6 left-6 flex space-x-3 z-10">
          <button
            onClick={() => router.back()}
            className="bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-all"
          >
            <FiArrowLeft className="w-6 h-6" />
          </button>
          <Link
            href="/"
            className="bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-all flex items-center space-x-2"
          >
            <FiArrowLeft className="w-4 h-4" />
            <span className="text-sm">Нүүр хуудас</span>
          </Link>
        </div>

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
                {news.category || news.type || "Мэдээлэл"}
              </span>
            </div>
            <h1 className="text-3xl lg:text-5xl font-bold text-white mb-4 leading-tight">
              {news.title}
            </h1>
            <p className="text-xl text-gray-200 mb-6">
              {news.subtitle || news.summary || news.excerpt}
            </p>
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
                  src={
                    news.author?.avatar
                      ? IMAGE_BASE_URL + news.author.avatar
                      : `https://ui-avatars.com/api/?name=${encodeURIComponent(
                          news.author?.name || "Зохиогч"
                        )}&background=3b82f6&color=fff&size=100`
                  }
                  alt={news.author?.name || "Зохиогч"}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {news.author?.name || news.authorName || "Зохиогч"}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {news.author?.role || news.authorRole || "Сэтгүүлч"}
                  </p>
                </div>
              </div>

              {/* Meta Info */}
              <div className="flex items-center gap-6 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <FiCalendar className="w-4 h-4" />
                  <span>{news.publishDate || news.createdAt || news.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FiClock className="w-4 h-4" />
                  <span>{news.readTime || "5 мин"} read</span>
                </div>
                <div className="flex items-center gap-2">
                  <FiEye className="w-4 h-4" />
                  <span>{(news.views || 0).toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Article Content */}
          <div className="p-8">
            <div className="prose prose-lg max-w-none">
              {(news.content || news.body || news.description || "")
                .split("\n")
                .map(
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
                {(news.tags || news.keywords || []).map((tag, index) => (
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
                  <span>{(news.likes || 0) + (isLiked ? 1 : 0)} likes</span>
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
            {(news.relatedNews || news.related || []).map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all cursor-pointer group"
                onClick={() => router.push(`/news/${item.id}`)}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={
                      item.image
                        ? IMAGE_BASE_URL + item.image
                        : "/images/bg.jpg"
                    }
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
                    <span>{item.date || item.createdAt}</span>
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

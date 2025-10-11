"use client";

import React, { useState, useEffect } from "react";
import { FiArrowLeft } from "react-icons/fi";
import Link from "next/link";
import apiService from "@/utils/api";
import { IMAGE_BASE_URL } from "@/utils/api";

const TourDetailPage = ({ params }) => {
  const [tour, setTour] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTour = async () => {
      try {
        setLoading(true);
        const tourData = await apiService.getTour(params.id);
        setTour(tourData.data.data);
      } catch (err) {
        setError("Аяллын мэдээлэл авахад алдаа гарлаа");
        console.error("Tour fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchTour();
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

  if (error || !tour) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Алдаа</h1>
          <p className="text-gray-600">
            {error || "Аяллын мэдээлэл олдсонгүй"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "20px",
        fontFamily: "system-ui, -apple-system, sans-serif",
        background: "#f8fafc",
        minHeight: "100vh",
      }}
    >
      {/* Hero Section */}
      <div
        style={{
          background: "#fff",
          borderRadius: "20px",
          overflow: "hidden",
          boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
          marginBottom: "30px",
        }}
      >
        <div
          style={{
            height: "400px",
            background: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url(${
              tour.image ? IMAGE_BASE_URL + tour.image : "/images/bg.jpg"
            })`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            display: "flex",
            alignItems: "flex-end",
            padding: "40px",
            position: "relative",
          }}
        >
          {/* Back Button */}
          <div style={{ position: "absolute", top: "20px", left: "20px" }}>
            <Link
              href="/"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                background: "rgba(255,255,255,0.2)",
                backdropFilter: "blur(10px)",
                color: "white",
                padding: "12px 16px",
                borderRadius: "25px",
                textDecoration: "none",
                fontSize: "14px",
                fontWeight: "500",
                transition: "all 0.3s ease",
              }}
              onMouseOver={(e) => {
                e.target.style.background = "rgba(255,255,255,0.3)";
              }}
              onMouseOut={(e) => {
                e.target.style.background = "rgba(255,255,255,0.2)";
              }}
            >
              <FiArrowLeft size={16} />
              <span>Нүүр хуудас</span>
            </Link>
          </div>
          <div style={{ color: "#fff" }}>
            <h1
              style={{
                fontSize: "3rem",
                fontWeight: "800",
                margin: "0 0 10px 0",
                textShadow: "2px 2px 4px rgba(0,0,0,0.5)",
              }}
            >
              {tour.name || tour.title}
            </h1>
            <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
              <div
                style={{ display: "flex", alignItems: "center", gap: "5px" }}
              >
                <span style={{ color: "#ffd700", fontSize: "1.2rem" }}>★</span>
                <span style={{ fontWeight: "600" }}>{tour.rating || 4.5}</span>
                <span style={{ opacity: 0.9 }}>
                  ({tour.reviews || 0} үнэлгээ)
                </span>
              </div>
              <div
                style={{
                  background: "rgba(255,255,255,0.2)",
                  padding: "8px 16px",
                  borderRadius: "20px",
                }}
              >
                {tour.duration || "7 хоног"}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "30px" }}
      >
        {/* Main Content */}
        <div>
          {/* Description */}
          <div
            style={{
              background: "#fff",
              padding: "30px",
              borderRadius: "16px",
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
              marginBottom: "25px",
            }}
          >
            <h2
              style={{
                fontSize: "1.8rem",
                fontWeight: "700",
                color: "#1e293b",
                marginBottom: "15px",
                borderBottom: "3px solid #3b82f6",
                paddingBottom: "10px",
              }}
            >
              Аяллын тухай
            </h2>
            <p
              style={{
                fontSize: "1.1rem",
                lineHeight: "1.7",
                color: "#475569",
                margin: 0,
              }}
            >
              {tour.description || tour.content}
            </p>
          </div>

          {/* Itinerary */}
          <div
            style={{
              background: "#fff",
              padding: "30px",
              borderRadius: "16px",
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
              marginBottom: "25px",
            }}
          >
            <h2
              style={{
                fontSize: "1.8rem",
                fontWeight: "700",
                color: "#1e293b",
                marginBottom: "20px",
                borderBottom: "3px solid #10b981",
                paddingBottom: "10px",
              }}
            >
              Хөтөлбөр
            </h2>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "15px" }}
            >
              {(tour.itinerary || tour.schedule || []).map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "15px",
                    padding: "20px",
                    background: "#f1f5f9",
                    borderRadius: "12px",
                    border: "1px solid #e2e8f0",
                  }}
                >
                  <div
                    style={{
                      background: "#3b82f6",
                      color: "#fff",
                      width: "30px",
                      height: "30px",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: "600",
                      fontSize: "0.9rem",
                      flexShrink: 0,
                    }}
                  >
                    {idx + 1}
                  </div>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "1.05rem",
                      color: "#334155",
                      lineHeight: "1.6",
                    }}
                  >
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* What's Included */}
          <div
            style={{
              background: "#fff",
              padding: "30px",
              borderRadius: "16px",
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
            }}
          >
            <h2
              style={{
                fontSize: "1.8rem",
                fontWeight: "700",
                color: "#1e293b",
                marginBottom: "20px",
                borderBottom: "3px solid #f59e0b",
                paddingBottom: "10px",
              }}
            >
              Багтсан зүйлс
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                gap: "12px",
              }}
            >
              {(tour.includes || tour.features || []).map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    padding: "12px",
                    background: "#f0fdf4",
                    borderRadius: "8px",
                    border: "1px solid #bbf7d0",
                  }}
                >
                  <span style={{ color: "#16a34a", fontSize: "1.2rem" }}>
                    ✓
                  </span>
                  <span style={{ color: "#166534", fontWeight: "500" }}>
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div>
          {/* Booking Card */}
          <div
            style={{
              background: "#fff",
              padding: "25px",
              borderRadius: "16px",
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
              marginBottom: "25px",
              position: "sticky",
              top: "20px",
            }}
          >
            <div style={{ textAlign: "center", marginBottom: "20px" }}>
              <div
                style={{
                  fontSize: "2.5rem",
                  fontWeight: "800",
                  color: "#dc2626",
                  marginBottom: "5px",
                }}
              >
                ₮{tour.price || tour.cost || "850,000"}
              </div>
              <div style={{ color: "#64748b", fontSize: "0.95rem" }}>
                хүн тутамд
              </div>
            </div>

            <div style={{ marginBottom: "20px" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "10px",
                }}
              >
                <span style={{ color: "#64748b" }}>Хугацаа:</span>
                <span style={{ fontWeight: "600", color: "#1e293b" }}>
                  {tour.duration || "7 хоног"}
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "10px",
                }}
              >
                <span style={{ color: "#64748b" }}>Хүндрэл:</span>
                <span style={{ fontWeight: "600", color: "#1e293b" }}>
                  {tour.difficulty || "Дунд зэрэг"}
                </span>
              </div>
            </div>

            <button
              style={{
                width: "100%",
                background: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
                color: "#fff",
                border: "none",
                padding: "15px",
                borderRadius: "12px",
                fontSize: "1.1rem",
                fontWeight: "600",
                cursor: "pointer",
                marginBottom: "15px",
                transition: "transform 0.2s",
              }}
              onMouseOver={(e) =>
                (e.target.style.transform = "translateY(-2px)")
              }
              onMouseOut={(e) => (e.target.style.transform = "translateY(0)")}
            >
              Захиалах
            </button>

            <button
              style={{
                width: "100%",
                background: "transparent",
                color: "#3b82f6",
                border: "2px solid #3b82f6",
                padding: "12px",
                borderRadius: "12px",
                fontSize: "1rem",
                fontWeight: "600",
                cursor: "pointer",
              }}
            >
              Асуулт асуух
            </button>
          </div>

          {/* Guide Info */}
          <div
            style={{
              background: "#fff",
              padding: "25px",
              borderRadius: "16px",
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
            }}
          >
            <h3
              style={{
                fontSize: "1.4rem",
                fontWeight: "700",
                color: "#1e293b",
                marginBottom: "15px",
              }}
            >
              Таны хөтөч
            </h3>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                marginBottom: "15px",
              }}
            >
              <img
                src={
                  tour.guide?.avatar
                    ? IMAGE_BASE_URL + tour.guide.avatar
                    : `https://ui-avatars.com/api/?name=${encodeURIComponent(
                        tour.guide?.name || "Хөтөч"
                      )}&background=3b82f6&color=fff&size=60`
                }
                alt="Хөтөч"
                style={{
                  width: "60px",
                  height: "60px",
                  borderRadius: "50%",
                  marginRight: "15px",
                  border: "3px solid #e2e8f0",
                }}
              />
              <div>
                <div
                  style={{
                    fontWeight: "600",
                    fontSize: "1.1rem",
                    color: "#1e293b",
                  }}
                >
                  {tour.guide?.name || "Хөтөч"}
                </div>
                <div style={{ color: "#64748b", fontSize: "0.9rem" }}>
                  {tour.guide?.experience || "8 жил"} туршлага
                </div>
              </div>
            </div>
            <div>
              <div
                style={{
                  color: "#64748b",
                  fontSize: "0.9rem",
                  marginBottom: "8px",
                }}
              >
                Ярьдаг хэлнүүд:
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {(tour.guide?.languages || ["Монгол", "Англи", "Хятад"]).map(
                  (lang, idx) => (
                    <span
                      key={idx}
                      style={{
                        background: "#eff6ff",
                        color: "#1d4ed8",
                        padding: "4px 10px",
                        borderRadius: "12px",
                        fontSize: "0.85rem",
                        fontWeight: "500",
                      }}
                    >
                      {lang}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TourDetailPage;

import Link from "next/link";
import React from "react";

export const StorySection = () => {
  return (
    <section className="relative overflow-hidden py-24 bg-sky-50">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20px 20px, rgba(14,165,233,.25) 1.5px, transparent 1.5px), radial-gradient(circle at 60px 60px, rgba(14,165,233,.25) 1.5px, transparent 1.5px)",
          backgroundSize: "160px 160px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left visuals */}
        <div className="relative mx-auto lg:mx-0">
          {/* Main large image placeholder */}
          <img
            className="w-[680px] max-w-full aspect-[4/3] rounded-3xl bg-gradient-to-br from-rose-200 via-sky-200 to-indigo-200 shadow-xl"
            src="/images/bg.jpg"
            alt="Mongolia Trekking Tours"
          />

          {/* Small video card */}
          <div className="absolute -bottom-8 left-8 w-[260px] max-w-[45%] aspect-video rounded-2xl bg-gradient-to-br from-teal-200 via-cyan-200 to-sky-200 shadow-lg flex items-center justify-center">
            <button className="w-12 h-12 rounded-full bg-white/90 shadow flex items-center justify-center">
              <svg
                className="w-6 h-6 text-sky-500"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M6.5 5.5v9l8-4.5-8-4.5z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Right content */}
        <div className="relative">
          <p className="text-sky-600 font-semibold mb-3 tracking-wider">
            Steppe by Steppe
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 leading-tight mb-6">
            Explore Mongolia
            <br />
            with ARUJAN LLC
          </h2>
          <p className="text-slate-600 leading-relaxed mb-10 max-w-xl">
            Mongolia Trekking Tours ARUJAN LLC is one of Mongolia's leading
            travel agencies, proudly operating since 2015. Based in Western
            Mongolia, we offer authentic travel experiences from the majestic
            Altai Mountains to the vast Gobi Desert.
          </p>

          {/* Feature list */}
          <div className="space-y-7 mb-10">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center shrink-0">
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    d="M4 8l4 4 8-8"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900">
                  Authentic Experiences
                </h3>
                <p className="text-slate-600">
                  Fully licensed tour operator offering genuine Mongolian
                  adventures with deep respect for local culture and nature.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center shrink-0">
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M10 2l2.39 4.84 5.34.78-3.86 3.76.91 5.3L10 14.77 4.32 16.68l.91-5.3L1.37 7.62l5.34-.78L10 2z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900">
                  Trusted Since 2015
                </h3>
                <p className="text-slate-600">
                  A recognized name in Mongolian tourism, committed to quality,
                  flexibility, and unforgettable travel experiences.
                </p>
              </div>
            </div>
          </div>

          <Link
            href="/about"
            className="inline-flex items-center gap-3 bg-slate-900 text-white px-6 py-3 rounded-xl hover:bg-slate-800 transition"
          >
            Discover Mongolia
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

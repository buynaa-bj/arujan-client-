"use client";
import React from "react";
import Image from "next/image";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiStar,
  FiHeart,
  FiUsers,
  FiAward,
  FiArrowLeft,
} from "react-icons/fi";
import Link from "next/link";

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-white">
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
            Mongolia Trekking Tours
            <span className="block text-sky-200">ARUJAN LLC</span>
          </h1>
          <p className="text-xl text-sky-100 max-w-3xl mx-auto leading-relaxed">
            Mongolia's leading travel agency, proudly operating since 2015
          </p>
          <div className="mt-8 flex justify-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 text-white font-semibold">
              "Steppe by Steppe – Explore Mongolia"
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-sky-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">
                About Mongolia Trekking Tours ARUJAN LLC
              </h2>
              <div className="space-y-6 text-slate-600 leading-relaxed">
                <p>
                  Mongolia Trekking Tours ARUJAN LLC is one of Mongolia's
                  leading travel agencies, proudly operating since 2015. Based
                  in the heart of Western Mongolia, we are an independent, fully
                  licensed tour operator offering authentic travel experiences
                  across the country from the majestic Altai Mountains to the
                  vast Gobi Desert.
                </p>
                <p>
                  Over the years, we have become a trusted name in Mongolian
                  tourism, recognized for our commitment to quality,
                  flexibility, and deep respect for local culture and nature.
                </p>
                <p>
                  Our motto "Steppe by Steppe – Explore Mongolia" reflects our
                  approach to travel: guiding you across Mongolia's endless
                  steppes and diverse landscapes, one unforgettable step at a
                  time.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/bg.jpg"
                  alt="Mongolia Landscape"
                  width={600}
                  height={400}
                  className="w-full h-96 object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-xl">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-sky-100 rounded-full flex items-center justify-center">
                    <FiAward className="w-6 h-6 text-sky-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Since 2015</p>
                    <p className="text-sm text-slate-600">Trusted Service</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              Our Mission
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              To share the richness of Mongolia's nomadic heritage and pristine
              natural beauty with the world
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-2xl bg-sky-50 hover:bg-sky-100 transition-colors">
              <div className="w-16 h-16 bg-sky-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <FiHeart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-4">
                Authentic Experiences
              </h3>
              <p className="text-slate-600">
                Creating meaningful and immersive travel experiences that
                connect people with Mongolia's ancient culture, wild nature, and
                warm-hearted communities
              </p>
            </div>

            <div className="text-center p-8 rounded-2xl bg-teal-50 hover:bg-teal-100 transition-colors">
              <div className="w-16 h-16 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <FiUsers className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-4">
                Community Support
              </h3>
              <p className="text-slate-600">
                Working with local guides, families, and small businesses to
                ensure your journey supports those who call this land home
              </p>
            </div>

            <div className="text-center p-8 rounded-2xl bg-emerald-50 hover:bg-emerald-100 transition-colors">
              <div className="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <FiStar className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-4">
                Sustainable Tourism
              </h3>
              <p className="text-slate-600">
                Committed to responsible tourism that protects and enriches
                Mongolia's heritage for future generations
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Why Travel With Us?</h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              We offer personalized tours tailored to your interests and
              professional guidance for unforgettable experiences
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-sky-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <FiUsers className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-3">Personalized Tours</h3>
              <p className="text-slate-400 text-sm">
                From standard and comfort options to luxury level experiences
                tailored to your interests
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <FiMapPin className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-3">
                Expert Local Guides
              </h3>
              <p className="text-slate-400 text-sm">
                Deep knowledge of Mongolia's landscapes, history, and cultures
                from experienced local professionals
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <FiHeart className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-3">
                Authentic Encounters
              </h3>
              <p className="text-slate-400 text-sm">
                Real connections with nomadic families, eagle hunters, and
                traditional artisans
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <FiAward className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-3">
                Full Service Support
              </h3>
              <p className="text-slate-400 text-sm">
                Complete support from planning to travel so you can focus on the
                journey
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-20 bg-sky-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/imagess.jpg"
                  alt="Akhjol Kyenjyebyek"
                  width={500}
                  height={600}
                  className="w-full h-96 object-cover"
                />
              </div>
              <div className="absolute -top-6 -right-6 bg-white rounded-2xl p-4 shadow-xl">
                <div className="text-center">
                  <p className="text-2xl font-bold text-sky-600">2015</p>
                  <p className="text-sm text-slate-600">Founded</p>
                </div>
              </div>
            </div>

            <div>
              <div className="mb-6">
                <h2 className="text-4xl font-bold text-slate-900 mb-2">
                  Akhjol Kyenjyebyek
                </h2>
                <p className="text-xl text-sky-600 font-semibold">
                  Founder & Tour Leader
                </p>
              </div>

              <div className="space-y-6 text-slate-600 leading-relaxed">
                <p>
                  My name is Akhjol, and I'm from Bayan-Ulgii, the westernmost
                  province of Mongolia, where the majestic Altai Mountains meet
                  the heart of Kazakh nomadic culture.
                </p>
                <p>
                  I hold a Bachelor's degree in Aeronautical Engineering from
                  Thailand and work as a qualified air traffic controller in
                  Mongolia. At the same time, I've been organizing custom travel
                  experiences for several years turning my passion for nature,
                  culture, and human connection into a meaningful business.
                </p>
                <p>
                  I founded Arujan LLC to offer truly authentic adventures
                  throughout all regions of Mongolia from the dramatic dunes of
                  the Gobi Desert, the lush forests of the north, and the
                  spiritual heartlands of Central Mongolia, to the rugged peaks
                  of the Altai Mountains in the west.
                </p>
                <p>
                  While our head office is based in Ulgii, we proudly lead
                  journeys nationwide, covering the diverse landscapes and
                  cultures of our beautiful country.
                </p>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <button className="inline-flex items-center gap-2 bg-sky-600 text-white px-6 py-3 rounded-xl hover:bg-sky-700 transition">
                  <FiMail className="w-5 h-5" />
                  Contact Us
                </button>
                <button className="inline-flex items-center gap-2 border-2 border-sky-600 text-sky-600 px-6 py-3 rounded-xl hover:bg-sky-600 hover:text-white transition">
                  <FiPhone className="w-5 h-5" />
                  Call Us
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-sky-600 to-teal-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Steppe by Steppe – Explore Mongolia
          </h2>
          <p className="text-xl mb-8 text-sky-100">
            Let Mongolia Trekking Tours ARUJAN LLC be your guide to one of the
            world's last great wildernesses. Travel with purpose. Discover with
            heart. Explore Mongolia—steppe by steppe.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-sky-600 px-8 py-4 rounded-xl font-semibold hover:bg-sky-50 transition">
              Start Your Journey
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-sky-600 transition">
              Learn More
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;

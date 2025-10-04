import React from 'react'
import Image from 'next/image'
import { Footer } from '@/components/header-footer/footer'

export default function TourGuideDetails() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <div className="relative h-96 bg-gradient-to-r from-teal-600 to-blue-700">
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-white">
          <h1 className="text-5xl font-bold mb-4">Tour Guide Details</h1>
          <nav className="text-lg">
            <span>Home</span>
            <span className="mx-2">/</span>
            <span>Guide Details</span>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* About Me Section */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="flex flex-col items-center">
            <div className="relative w-64 h-64 mb-6">
              <Image
                src="/images/imagess.jpg"
                alt="Jacob Jones"
                fill
                className="rounded-full object-cover"
              />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Jacob Jones</h3>
            <p className="text-gray-600 mb-4">Tour Guide</p>
            <div className="flex space-x-4">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white text-sm">f</span>
              </div>
              <div className="w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center">
                <span className="text-white text-sm">t</span>
              </div>
              <div className="w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center">
                <span className="text-white text-sm">i</span>
              </div>
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm">in</span>
              </div>
              <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-white text-sm">p</span>
              </div>
            </div>
          </div>
          
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">About Me</h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
          </div>
        </div>

        {/* Experience Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">5 Years of Experiences</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
          </p>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
          </p>
          
          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white border-2 border-blue-200 rounded-lg p-6 text-center">
              <h3 className="text-3xl font-bold text-gray-800 mb-2">2K+</h3>
              <p className="text-gray-600">Total Guide</p>
            </div>
            <div className="bg-white border-2 border-blue-200 rounded-lg p-6 text-center">
              <h3 className="text-3xl font-bold text-gray-800 mb-2">65+</h3>
              <p className="text-gray-600">Total Client</p>
            </div>
            <div className="bg-white border-2 border-blue-200 rounded-lg p-6 text-center">
              <h3 className="text-3xl font-bold text-gray-800 mb-2">79</h3>
              <p className="text-gray-600">Award Won</p>
            </div>
            <div className="bg-white border-2 border-blue-200 rounded-lg p-6 text-center">
              <h3 className="text-3xl font-bold text-gray-800 mb-2">120+</h3>
              <p className="text-gray-600">Total Event</p>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">Contact With Me</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center mr-4">
                  <span className="text-white">📍</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-800">Our Address</h3>
              </div>
              <p className="text-gray-600">2890 Hillview Street Victoria Road, New York, Canada.</p>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center mr-4">
                  <span className="text-white">📞</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-800">Phone Number</h3>
              </div>
              <p className="text-gray-600">+01 234 567 890</p>
              <p className="text-gray-600">+08 876 543 210</p>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center mr-4">
                  <span className="text-white">✉️</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-800">Email Address</h3>
              </div>
              <p className="text-gray-600">mail@tourm.com</p>
              <p className="text-gray-600">support123@tourm.com</p>
            </div>
          </div>
        </div>
      </div>

      {/* Meet with Tour Guide Section */}
      <div className="bg-blue-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Meet with Tour Guide</h2>
            <p className="text-gray-600 text-lg">Meet with Tour Guide</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Jacob Jones */}
            <div className="text-center">
              <div className="relative w-48 h-48 mx-auto mb-6">
                <Image
                  src="/images/imagess.jpg"
                  alt="Jacob Jones"
                  fill
                  className="rounded-full object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Jacob Jones</h3>
              <div className="flex justify-center space-x-3">
                <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">f</span>
                </div>
                <div className="w-6 h-6 bg-blue-400 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">t</span>
                </div>
                <div className="w-6 h-6 bg-pink-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">i</span>
                </div>
                <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">in</span>
                </div>
                <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">p</span>
                </div>
              </div>
            </div>
            
            {/* Maria Prova */}
            <div className="text-center">
              <div className="relative w-48 h-48 mx-auto mb-6">
                <Image
                  src="/images/imagess.jpg"
                  alt="Maria Prova"
                  fill
                  className="rounded-full object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Maria Prova</h3>
              <div className="flex justify-center space-x-3">
                <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">f</span>
                </div>
                <div className="w-6 h-6 bg-blue-400 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">t</span>
                </div>
                <div className="w-6 h-6 bg-pink-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">i</span>
                </div>
                <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">in</span>
                </div>
                <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">p</span>
                </div>
              </div>
            </div>
            
            {/* Rebeka Malihe */}
            <div className="text-center">
              <div className="relative w-48 h-48 mx-auto mb-6">
                <Image
                  src="/images/imagess.jpg"
                  alt="Rebeka Malihe"
                  fill
                  className="rounded-full object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Rebeka Malihe</h3>
              <div className="flex justify-center space-x-3">
                <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">f</span>
                </div>
                <div className="w-6 h-6 bg-blue-400 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">t</span>
                </div>
                <div className="w-6 h-6 bg-pink-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">i</span>
                </div>
                <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">in</span>
                </div>
                <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">p</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Carousel dots */}
          <div className="flex justify-center mt-8 space-x-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            <div className="w-3 h-3 bg-blue-200 rounded-full"></div>
            <div className="w-3 h-3 bg-blue-200 rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  )
}

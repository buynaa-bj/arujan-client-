"use client";
import Image from "next/image";
import React from "react";

export const SellSection = () => {
  return (
    <div className="w-full font-sans">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-teal-900 to-teal-800 py-16 px-6">
        {/* Pattern background */}
        <div className="absolute inset-0 opacity-20 bg-[url('/pattern.svg')]"></div>

        <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center justify-between gap-10 md:flex-row">
          {/* Text */}
          <div className="flex-1 text-white">
            <h2 className="font-script text-2xl">This Summer Offer</h2>
            <h1 className="mb-4 text-5xl font-bold md:text-6xl">GET 30% OFF</h1>
            <p className="mb-3 text-lg">Next trip, From Our Mobile App</p>
            <p className="mb-6 text-sm text-gray-200 leading-relaxed">
              Travel from Aug 25 to Nov 28 for exciting offers and guaranteed
              rewards.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <button className="rounded-full border-2 border-white px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-teal-900">
                Learn More →
              </button>
              <button className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-teal-900 shadow transition hover:bg-gray-200">
                Download App →
              </button>
            </div>
          </div>

          {/* Visual */}
          <div className="relative flex flex-1 items-center justify-center">
            {/* Phone mockup image */}
            <div className="relative z-20 w-52 h-96">
              <Image
                src="/images/phone-mockup.png" // өөрийн зургаа оруул
                alt="Phone Mockup"
                fill
                className="object-contain"
              />
            </div>

            {/* Traveler girl image */}
            <div className="absolute -right-16 -bottom-10 hidden md:block w-56 h-72 z-10">
              <Image
                src="/images/imagess.jpg" // өөрийн зургаа оруул
                alt="Traveler Girl"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
<div className="relative bg-white py-20 px-6">
  <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 text-center sm:grid-cols-2 md:grid-cols-4">
    {/* Item */}
    <div>
      <div className="mx-auto mb-3 flex h-36 w-36 items-center justify-center rounded-full border-2 border-sky-400 bg-sky-50 text-3xl font-bold text-black">
        12
      </div>
      <p className="text-gray-600 font-medium">Years Experience</p>
    </div>

    <div>
      <div className="mx-auto mb-3 flex h-36 w-36 items-center justify-center rounded-full border-2 border-sky-400 bg-sky-50 text-3xl font-bold text-black">
        97%
      </div>
      <p className="text-gray-600 font-medium">Retention Rate</p>
    </div>

    <div>
      <div className="mx-auto mb-3 flex h-36 w-36 items-center justify-center rounded-full border-2 border-sky-400 bg-sky-50 text-3xl font-bold text-black">
        8k
      </div>
      <p className="text-gray-600 font-medium">Tour Completed</p>
    </div>

    <div>
      <div className="mx-auto mb-3 flex h-36 w-36 items-center justify-center rounded-full border-2 border-sky-400 bg-sky-50 text-3xl font-bold text-black">
        19k
      </div>
      <p className="text-gray-600 font-medium">Happy Travellers</p>
    </div>
  </div>

  {/* Decoration elements */}
  <div className="pointer-events-none absolute left-10 top-10 hidden md:block">
    <Image src="/cartImg(2).jpg" alt="Balloon" width={60} height={80} />
  </div>
  <div className="pointer-events-none absolute right-20 top-20 hidden md:block">
    <Image src="/cartImg(3).jpg" alt="Sailboat" width={80} height={60} />
  </div>
</div>

        
    </div>
  );
};

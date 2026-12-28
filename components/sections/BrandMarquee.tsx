"use client";

import React from "react";

const BRANDS = [
  {
    name: "PORSCHE",
    logo: (
      <div className="relative h-12 w-12 flex items-center justify-center">
        <img
          src="https://cdn.simpleicons.org/porsche/F4F3EF"
          alt="Porsche"
          className="h-12 w-12 object-contain opacity-45 group-hover:opacity-0 transition-opacity duration-500"
        />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <svg viewBox="0 0 100 100" className="absolute h-12 w-12">
            <path
              d="M15 4 H85 V48 C85 77 50 96 50 98 C50 96 15 77 15 48 Z"
              fill="#0A0A0A"
            />
            <rect x="50" y="27" width="33" height="8.5" fill="#B11F24" />
            <rect x="50" y="43.5" width="33" height="7.5" fill="#B11F24" />
            <rect x="17" y="61.5" width="33" height="10.5" fill="#B11F24" />
            <path
              d="M21 82.5 H50 V95 C36 90 25 86 21 82.5 Z"
              fill="#B11F24"
            />
            <path
              d="M36 31 H64 V55 C64 63 50 68 50 68 C50 68 36 63 36 55 Z"
              fill="#0A0A0A"
            />
          </svg>
          <img
            src="https://cdn.simpleicons.org/porsche/D4AF37"
            alt="Porsche Crest"
            className="relative z-10 h-12 w-12 object-contain"
          />
        </div>
      </div>
    ),
  },
  {
    name: "FERRARI",
    logo: (
      <img
        src="https://cdn.simpleicons.org/ferrari/F4F3EF"
        alt="Ferrari"
        className="h-12 w-12 object-contain opacity-45 group-hover:opacity-100 group-hover:drop-shadow-[0_0_10px_rgba(244,243,239,0.45)] transition-all duration-500"
      />
    ),
  },
  {
    name: "BMW",
    logo: (
      <div className="relative h-12 w-12 flex items-center justify-center">
        <svg
          viewBox="0 0 100 100"
          className="h-12 w-12 transition-all duration-500 grayscale opacity-45 group-hover:grayscale-0 group-hover:opacity-100"
        >
          <circle
            cx="50"
            cy="50"
            r="46"
            fill="#111111"
            stroke="#F4F3EF"
            strokeWidth="3.5"
          />
          <circle
            cx="50"
            cy="50"
            r="29"
            fill="#F4F3EF"
            stroke="#F4F3EF"
            strokeWidth="2"
          />
          <path d="M50 21 A29 29 0 0 0 21 50 H50 Z" fill="#0066B1" />
          <path d="M50 79 A29 29 0 0 0 79 50 H50 Z" fill="#0066B1" />
          <path
            d="M50 21 V79 M21 50 H79"
            stroke="#111111"
            strokeWidth="1.8"
          />
          <text
            x="50"
            y="16"
            textAnchor="middle"
            fill="#F4F3EF"
            fontSize="11"
            fontWeight="bold"
            fontFamily="sans-serif"
          >
            M
          </text>
          <text
            x="24"
            y="27"
            textAnchor="middle"
            fill="#F4F3EF"
            fontSize="11"
            fontWeight="bold"
            fontFamily="sans-serif"
            transform="rotate(-42 24 27)"
          >
            B
          </text>
          <text
            x="76"
            y="27"
            textAnchor="middle"
            fill="#F4F3EF"
            fontSize="11"
            fontWeight="bold"
            fontFamily="sans-serif"
            transform="rotate(42 76 27)"
          >
            W
          </text>
        </svg>
      </div>
    ),
  },
  {
    name: "MCLAREN",
    logo: (
      <svg
        viewBox="0 0 160 90"
        className="h-11 w-auto transition-all duration-500 text-[#F4F3EF]/45 group-hover:text-[#FF6B00]"
      >
        <path
          d="M8 56 C48 22 104 8 134 16 C152 21 150 42 130 58 C112 72 86 82 70 86 C80 68 86 50 74 42 C58 32 30 44 8 56 Z"
          fill="currentColor"
        />
        <path
          d="M110 21 C128 20 139 27 135 41 C138 30 128 24 110 21 Z"
          fill="#141414"
          className="group-hover:fill-[#F4F3EF] transition-colors duration-500"
        />
      </svg>
    ),
  },
  {
    name: "MERCEDES-BENZ",
    logo: (
      <svg
        viewBox="0 0 100 100"
        className="h-12 w-12 text-[#F4F3EF] opacity-45 group-hover:opacity-100 group-hover:drop-shadow-[0_0_10px_rgba(244,243,239,0.45)] transition-all duration-500"
      >
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.2"
        />
        <circle
          cx="50"
          cy="50"
          r="41.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.5"
        />
        <polygon
          points="50,8 56.9,46 50,50"
          fill="currentColor"
          opacity="0.55"
        />
        <polygon points="50,8 43.1,46 50,50" fill="currentColor" />
        <polygon
          points="86.4,71 50,58 50,50"
          fill="currentColor"
          opacity="0.55"
        />
        <polygon points="86.4,71 56.9,46 50,50" fill="currentColor" />
        <polygon
          points="13.6,71 43.1,46 50,50"
          fill="currentColor"
          opacity="0.55"
        />
        <polygon points="13.6,71 50,58 50,50" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "AUDI",
    logo: (
      <img
        src="https://cdn.simpleicons.org/audi/F4F3EF"
        alt="Audi"
        className="h-10 w-auto object-contain opacity-45 group-hover:opacity-100 group-hover:drop-shadow-[0_0_10px_rgba(244,243,239,0.45)] transition-all duration-500"
      />
    ),
  },
];

export default function BrandMarquee() {
  const repeatedBrands = [...BRANDS, ...BRANDS, ...BRANDS];

  return (
    <section className="w-full overflow-hidden bg-[#141414] py-16 text-[#F4F3EF]">
      <div className="relative w-full overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 md:w-44 bg-gradient-to-r from-[#141414] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 md:w-44 bg-gradient-to-l from-[#141414] to-transparent" />

        <div className="animate-marquee-slow items-center">
          {repeatedBrands.map((brand, index) => (
            <div
              key={`${brand.name}-${index}`}
              className="group flex w-44 md:w-56 flex-col items-center justify-center gap-4 px-6 cursor-pointer"
            >
              <div className="flex h-14 items-center justify-center transition-transform duration-500 group-hover:scale-110">
                {brand.logo}
              </div>
              <span className="text-[10px] md:text-[11px] font-normal uppercase tracking-[0.28em] text-[#F4F3EF]/45 group-hover:text-[#F4F3EF] transition-colors duration-500">
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

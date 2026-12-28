"use client";

import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowLeft, ArrowRight } from "lucide-react";

const TESTIMONIALS = [
  {
    id: "01",
    quote:
      "Proses pencarian 911 GT3 RS dengan spesifikasi yang saya inginkan berjalan sangat cepat disertai paparan dokumen servis resmi yang terbuka sejak pertemuan pertama.",
    name: "Aditya Pratama",
    role: "Kolektor Otomotif, Jakarta",
    unit: "Porsche 911 GT3 RS",
  },
  {
    id: "02",
    quote:
      "Jarang ada showroom di Indonesia yang benar-benar menjaga detail orisinalitas cat serta riwayat perawatan Ferrari hingga pengiriman tertutup yang rapi sampai ke garasi saya.",
    name: "Hendra Wijaya",
    role: "Pengusaha, Bandung",
    unit: "Ferrari 488 Pista",
  },
  {
    id: "03",
    quote:
      "Sesi private viewing di Braga terasa sangat tenang sementara tim spesialis NUVER menjawab setiap pertanyaan teknis dengan data inspeksi yang konkret.",
    name: "Reza Mahendra",
    role: "Arsitek & Antusias Sportscar, Surabaya",
    unit: "McLaren 720S Coupe",
  },
  {
    id: "04",
    quote:
      "Dari konsultasi awal hingga serah terima M4 Competition, standar pelayanannya konsisten seperti butik otomotif Eropa dengan kondisi unit yang terasa baru keluar dari pabrik.",
    name: "Dimas Kusuma",
    role: "Direktur Investasi, Jakarta",
    unit: "BMW M4 Competition",
  },
];

export default function TestimonialSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);

  const activeItem = TESTIMONIALS[activeIndex];

  useEffect(() => {
    if (!contentRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }
      );
    });

    return () => ctx.revert();
  }, [activeIndex]);

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? TESTIMONIALS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === TESTIMONIALS.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section
      id="testimoni"
      className="w-full bg-[#F4F3EF] py-24 md:py-32 text-[#181818]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-[#181818]/12 pb-10 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#181818]/50">
              03 / SUARA KOLEKTOR
            </p>
            <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-[#181818]">
              Kepercayaan Para Pemilik
            </h2>
          </div>

          <div className="flex items-center gap-5">
            <span className="font-michroma text-xs tracking-[0.2em] text-[#181818]/50">
              {activeItem.id} / 0{TESTIMONIALS.length}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Testimoni sebelumnya"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#181818]/20 text-[#181818] hover:border-[#181818] hover:bg-[#181818] hover:text-[#F4F3EF] transition-all duration-300"
              >
                <ArrowLeft className="h-4 w-4 stroke-[1.7]" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Testimoni berikutnya"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#181818]/20 text-[#181818] hover:border-[#181818] hover:bg-[#181818] hover:text-[#F4F3EF] transition-all duration-300"
              >
                <ArrowRight className="h-4 w-4 stroke-[1.7]" />
              </button>
            </div>
          </div>
        </div>

        <div ref={contentRef} className="py-14 md:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-3">
              <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#181818]/45">
                UNIT DIPEROLEH
              </p>
              <p className="mt-2 text-sm font-semibold tracking-tight text-[#181818]">
                {activeItem.unit}
              </p>

              <div className="mt-8 border-t border-[#181818]/12 pt-6">
                <p className="text-base font-semibold text-[#181818]">
                  {activeItem.name}
                </p>
                <p className="mt-1 text-xs font-normal text-[#181818]/55">
                  {activeItem.role}
                </p>
              </div>
            </div>

            <div className="lg:col-span-9">
              <blockquote className="text-2xl sm:text-3xl md:text-4xl font-normal leading-[1.35] tracking-tight text-[#181818]">
                &ldquo;{activeItem.quote}&rdquo;
              </blockquote>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 border-t border-[#181818]/12 pt-8 lg:grid-cols-4">
          {TESTIMONIALS.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`group relative pt-4 text-left transition-opacity duration-300 ${
                  isActive ? "opacity-100" : "opacity-45 hover:opacity-80"
                }`}
              >
                <span
                  className={`absolute top-0 left-0 h-[2px] bg-[#181818] transition-all duration-500 ${
                    isActive ? "w-full" : "w-0 group-hover:w-8"
                  }`}
                />
                <p className="font-michroma text-[10px] tracking-[0.2em] text-[#181818]/50">
                  {item.id}
                </p>
                <p className="mt-2 text-sm font-semibold text-[#181818]">
                  {item.name}
                </p>
                <p className="mt-0.5 text-xs text-[#181818]/60">{item.unit}</p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

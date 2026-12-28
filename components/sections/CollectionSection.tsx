"use client";

import React from "react";
import Link from "next/link";
import { FEATURED_CARS } from "@/constants";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const getFeaturedCarCalibration = (imagePath: string) => {
  if (imagePath.includes("porsche911")) {
    return "scale-[1.12] translate-y-1";
  }
  if (imagePath.includes("ferrari")) {
    return "scale-[1.10] translate-y-2";
  }
  if (imagePath.includes("bmw4")) {
    return "scale-[0.94] translate-y-3.5";
  }
  if (imagePath.includes("mclaren720")) {
    return "scale-[1.28] -translate-y-0.5";
  }
  return "scale-100";
};

export default function CollectionSection() {
  return (
    <section
      id="koleksi"
      className="w-full bg-[#F4F3EF] text-[#181818] border-t border-[#181818]/10"
    >
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-6 pt-16 pb-12 sm:flex-row sm:items-end md:px-12 md:pt-20 md:pb-12">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#181818]/50">
            01 / KURASI PILIHAN
          </p>
          <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-[#181818]">
            Koleksi Unggulan
          </h2>
        </div>

        <Link
          href="/koleksi"
          className="group inline-flex items-center gap-2 border-b border-[#181818]/30 pb-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[#181818] hover:border-[#181818] transition-colors w-fit"
        >
          <span>Lihat Semua Unit</span>
          <ArrowUpRight className="h-4 w-4 stroke-[1.8] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 w-full border-t border-[#181818]/10">
        {FEATURED_CARS.map((car, index) => (
          <Link
            key={car.id}
            href={car.href}
            className={`group relative flex flex-col justify-between overflow-hidden px-8 py-12 md:px-14 md:py-16 border-b border-[#181818]/10 ${
              index % 2 === 0 ? "md:border-r md:border-[#181818]/10" : ""
            } hover:bg-[#EAE8E2]/70 transition-colors duration-500`}
          >
            <div className="relative z-10 flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#181818]/45">
                  0{index + 1} / {car.brand}
                </p>
                <h3 className="mt-2 text-xl md:text-2xl font-semibold tracking-tight text-[#181818]">
                  {car.brand} {car.name}
                </h3>
                <div className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#181818]/65 group-hover:text-[#181818] transition-colors">
                  <span>Jelajahi {car.name}</span>
                  <ArrowRight className="h-3.5 w-3.5 stroke-[1.8] transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </div>

              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#181818]/15 text-[#181818]/60 group-hover:border-[#181818] group-hover:bg-[#181818] group-hover:text-[#F4F3EF] transition-all duration-300">
                <ArrowUpRight className="h-4 w-4 stroke-[1.8]" />
              </span>
            </div>

            <div className="relative my-8 flex h-60 w-full items-center justify-center sm:h-72 transition-transform duration-700 ease-out group-hover:scale-[1.03]">
              <img
                src={car.image}
                alt={`${car.brand} ${car.name}`}
                className={`max-h-full w-[90%] max-w-[520px] object-contain object-center ${getFeaturedCarCalibration(
                  car.image
                )}`}
              />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { CATALOG_CARS } from "@/constants";
import { CarModel } from "@/types";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

const BRAND_FILTERS = [
  "Porsche",
  "Ferrari",
  "BMW",
  "McLaren",
  "Mercedes-Benz",
  "Audi",
];

const getCatalogCarCalibration = (imagePath: string) => {
  if (imagePath.includes("porsche911")) {
    return "scale-[1.04]";
  }
  if (imagePath.includes("porsche718")) {
    return "scale-[0.98]";
  }
  if (imagePath.includes("ferrari")) {
    return "scale-[1.04] translate-y-1";
  }
  if (imagePath.includes("bmw4")) {
    return "scale-[0.84] translate-y-1";
  }
  if (imagePath.includes("bmwm3")) {
    return "scale-[0.88] translate-y-0.5";
  }
  if (imagePath.includes("mclaren720")) {
    return "scale-[1.24] -translate-y-0.5";
  }
  if (imagePath.includes("merc")) {
    return "scale-[1.18] translate-y-0.5";
  }
  if (imagePath.includes("audi")) {
    return "scale-[1.08] translate-y-0.5";
  }
  return "scale-100";
};

export default function KoleksiPage() {
  const pathname = usePathname();
  const pageRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);

  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [selectedCar, setSelectedCar] = useState<CarModel | null>(null);

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      setSelectedCar(null);
    });

    const handleResetKoleksi = () => {
      setSelectedCar(null);
      setSelectedBrand(null);
    };

    window.addEventListener("nuver-reset-koleksi", handleResetKoleksi);
    window.addEventListener("popstate", handleResetKoleksi);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("nuver-reset-koleksi", handleResetKoleksi);
      window.removeEventListener("popstate", handleResetKoleksi);
    };
  }, [pathname]);

  useEffect(() => {
    if (selectedCar) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".koleksi-hero-reveal",
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, [selectedCar]);

  useEffect(() => {
    if (selectedCar || !gridRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".koleksi-card-reveal",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.06,
          ease: "power3.out",
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [selectedBrand, selectedCar]);

  useEffect(() => {
    if (!selectedCar || !detailRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".detail-reveal",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
        }
      );
    }, detailRef);

    return () => ctx.revert();
  }, [selectedCar]);

  const handleOpenSpec = (car: CarModel) => {
    setSelectedCar(car);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const filteredCars = CATALOG_CARS.filter((car) => {
    if (!selectedBrand) return true;
    return car.brand === selectedBrand;
  });

  const getBrandCount = (brand: string) =>
    CATALOG_CARS.filter((car) => car.brand === brand).length;

  const formatIndex = (num: number) => (num < 10 ? `0${num}` : `${num}`);

  return (
    <main
      ref={pageRef}
      className="min-h-screen bg-[#141414] text-[#F4F3EF] flex flex-col justify-between"
    >
      <Navbar />

      {selectedCar ? (
        <div ref={detailRef} className="flex-1">
          <section className="w-full bg-[#141414] pt-36 pb-16 md:pt-44 md:pb-20">
            <div className="mx-auto max-w-7xl px-6 md:px-12">
              <button
                type="button"
                onClick={() => setSelectedCar(null)}
                className="detail-reveal group inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.22em] text-[#F4F3EF]/65 hover:text-[#F4F3EF] transition-colors"
              >
                <ArrowLeft className="h-4 w-4 stroke-[1.8] transition-transform duration-300 group-hover:-translate-x-1" />
                <span>Kembali ke Koleksi</span>
              </button>

              <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
                <div className="detail-reveal lg:col-span-8">
                  <div className="flex items-center gap-3.5">
                    <span className="h-[1.5px] w-8 bg-[#F4F3EF]/60" />
                    <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#F4F3EF]/60">
                      {selectedCar.brand} / {selectedCar.specs?.segment}
                    </p>
                  </div>
                  <h1 className="mt-4 text-3xl sm:text-5xl lg:text-6xl font-medium leading-[1.1] tracking-tight text-[#F4F3EF]">
                    {selectedCar.name}
                  </h1>
                  <p className="mt-4 text-sm md:text-base font-light text-[#F4F3EF]/65">
                    {selectedCar.tagline}
                  </p>
                </div>

                <div className="detail-reveal lg:col-span-4 lg:text-right">
                  <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#F4F3EF]/45">
                    HARGA PENAWARAN
                  </p>
                  <p className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-[#F4F3EF]">
                    {selectedCar.price}
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="w-full bg-[#F4F3EF] py-16 md:py-24 text-[#181818]">
            <div className="mx-auto max-w-7xl px-6 md:px-12">
              <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
                <div className="detail-reveal lg:col-span-6">
                  <div className="flex aspect-[16/10] w-full items-center justify-center border border-[#181818]/15 bg-[#F4F3EF] p-6 sm:p-10 overflow-hidden">
                    <img
                      src={selectedCar.image}
                      alt={selectedCar.name}
                      className={`max-h-[86%] w-[90%] object-contain object-center ${getCatalogCarCalibration(
                        selectedCar.image
                      )}`}
                    />
                  </div>
                </div>
                <div className="detail-reveal lg:col-span-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#181818]/65">
                    SPESIFIKASI UTAMA
                  </p>

                  <div className="mt-6 grid grid-cols-2 border-t border-l border-[#181818]/15">
                    {[
                      { label: "Segmen", value: selectedCar.specs?.segment },
                      { label: "Tipe Bodi", value: selectedCar.specs?.bodyType },
                      {
                        label: "Transmisi",
                        value: selectedCar.specs?.transmission,
                      },
                      {
                        label: "Kecepatan Maks",
                        value: selectedCar.specs?.topSpeed,
                      },
                      { label: "Tenaga Mesin", value: selectedCar.specs?.power },
                      {
                        label: "Tempat Duduk",
                        value: `${selectedCar.specs?.seats} Penumpang`,
                      },
                    ].map((spec) => (
                      <div
                        key={spec.label}
                        className="border-r border-b border-[#181818]/15 p-5 sm:p-6"
                      >
                        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#181818]/55">
                          {spec.label}
                        </p>
                        <p className="mt-2 text-base sm:text-lg font-semibold text-[#181818]">
                          {spec.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Link
                      href="/kontak"
                      className="group inline-flex items-center gap-3 bg-[#181818] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#F4F3EF] hover:bg-[#2E2E2E] transition-all duration-300"
                    >
                      <span>Jadwalkan Kunjungan Unit</span>
                      <ArrowUpRight className="h-4 w-4 stroke-[1.8] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => setSelectedCar(null)}
                      className="inline-flex items-center gap-2 border border-[#181818]/30 px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#181818] hover:border-[#181818] hover:bg-[#EAE8E2] transition-all duration-300"
                    >
                      <span>Unit Lainnya</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      ) : (
        <div className="flex-1">
          <section className="w-full bg-[#141414] pt-36 pb-16 md:pt-44 md:pb-20">
            <div className="mx-auto max-w-7xl px-6 md:px-12">
              <div className="koleksi-hero-reveal flex items-center gap-3.5">
                <span className="h-[1.5px] w-8 bg-[#F4F3EF]/60" />
                <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#F4F3EF]/60">
                  KOLEKSI NUVER
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
                <div className="koleksi-hero-reveal lg:col-span-8">
                  <h1 className="text-3xl sm:text-5xl lg:text-6xl font-medium leading-[1.12] tracking-tight text-[#F4F3EF]">
                    Kurasi unit performa terbaik.
                  </h1>
                </div>

                <div className="koleksi-hero-reveal lg:col-span-4 lg:text-right">
                  <p className="text-sm md:text-base font-light leading-relaxed text-[#F4F3EF]/65 lg:ml-auto lg:max-w-sm">
                    Setiap kendaraan telah melewati inspeksi teknis menyeluruh
                    dan siap untuk peninjauan privat di Bandung.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="w-full bg-[#F4F3EF] text-[#181818] pb-20 md:pb-28">
            <div className="border-b border-[#181818]/15 bg-[#F4F3EF]">
              <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-6 md:px-12 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
                  <button
                    type="button"
                    onClick={() => setSelectedBrand(null)}
                    className={`shrink-0 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] border transition-all duration-300 ${
                      selectedBrand === null
                        ? "border-[#181818] bg-[#181818] text-[#F4F3EF]"
                        : "border-[#181818]/25 bg-transparent text-[#181818]/80 hover:border-[#181818] hover:text-[#181818]"
                    }`}
                  >
                    Semua ({CATALOG_CARS.length})
                  </button>

                  {BRAND_FILTERS.map((brand) => {
                    const isActive = selectedBrand === brand;
                    return (
                      <button
                        key={brand}
                        type="button"
                        onClick={() =>
                          setSelectedBrand((prev) =>
                            prev === brand ? null : brand
                          )
                        }
                        className={`shrink-0 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] border transition-all duration-300 ${
                          isActive
                            ? "border-[#181818] bg-[#181818] text-[#F4F3EF]"
                            : "border-[#181818]/25 bg-transparent text-[#181818]/80 hover:border-[#181818] hover:text-[#181818]"
                        }`}
                      >
                        {brand} ({getBrandCount(brand)})
                      </button>
                    );
                  })}
                </div>

                <p className="shrink-0 font-michroma text-[11px] uppercase tracking-[0.2em] text-[#181818]/60">
                  {formatIndex(filteredCars.length)} Unit Ditampilkan
                </p>
              </div>
            </div>

            <div className="mx-auto max-w-7xl px-6 pt-12 md:px-12 md:pt-16">
              <div
                ref={gridRef}
                className="grid grid-cols-1 border-t border-l border-[#181818]/15 md:grid-cols-2 lg:grid-cols-3"
              >
                {filteredCars.map((car, index) => (
                  <button
                    key={car.id}
                    type="button"
                    onClick={() => handleOpenSpec(car)}
                    className="koleksi-card-reveal group flex flex-col justify-between border-r border-b border-[#181818]/15 bg-[#F4F3EF] p-7 text-left hover:bg-[#EAE8E2]/80 transition-colors duration-500 sm:p-9"
                  >
                    <div className="flex w-full items-center justify-between gap-4">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#181818]/55">
                        {formatIndex(index + 1)} / {car.brand}
                      </span>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#181818]/50">
                        {car.specs?.segment}
                      </span>
                    </div>

                    <div className="my-7 flex aspect-[16/9] w-full items-center justify-center overflow-hidden">
                      <div className="flex h-full w-full items-center justify-center transition-transform duration-700 ease-out group-hover:scale-[1.05]">
                        <img
                          src={car.image}
                          alt={car.name}
                          className={`max-h-[76%] w-[80%] object-contain object-center ${getCatalogCarCalibration(
                            car.image
                          )}`}
                        />
                      </div>
                    </div>

                    <div className="w-full border-t border-[#181818]/12 pt-5">
                      <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-[#181818]">
                        {car.name}
                      </h2>
                      <p className="mt-1 text-xs font-medium text-[#181818]/60">
                        {car.tagline}
                      </p>

                      <div className="mt-5 flex items-center justify-between gap-4">
                        <p className="text-base font-semibold text-[#181818]">
                          {car.price}
                        </p>

                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#181818]/75 group-hover:text-[#181818] transition-colors">
                          <span>Detail</span>
                          <ArrowRight className="h-3.5 w-3.5 stroke-[2] transition-transform duration-300 group-hover:translate-x-1" />
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}

      <Footer />
    </main>
  );
}

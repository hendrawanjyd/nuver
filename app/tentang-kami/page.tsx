"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const GALLERY_SLIDES = [
  {
    src: "https://images.unsplash.com/photo-1750218193690-a7080620ba86?q=80&w=1631&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    label: "Koleksi Kurasi NUVER",
    caption: "Standar Presisi & Orisinalitas",
  },
  {
    src: "https://images.unsplash.com/photo-1624859636460-4434ba434e28?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    label: "Galeri Jalan Braga",
    caption: "Ruang Pamer Privat Bandung",
  },
  {
    src: "https://images.unsplash.com/photo-1718903747534-3febe8ee6535?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    label: "Performa & Estetika",
    caption: "Pilihan Kolektor Otomotif",
  },
];

const CURATION_STEPS = [
  {
    number: "01",
    title: "Seleksi & Verifikasi Riwayat",
    description:
      "Setiap calon unit ditelusuri rekam jejak servis resmi, keabsahan dokumen, serta riwayat kepemilikannya sebelum disetujui masuk ke inventaris NUVER.",
  },
  {
    number: "02",
    title: "Inspeksi Teknis 150 Titik",
    description:
      "Tim spesialis memeriksa kompresi mesin, transmisi, struktur sasis, sistem kelistrikan, hingga ketebalan cat pabrikan menggunakan alat diagnostik presisi.",
  },
  {
    number: "03",
    title: "Detailing & Serah Terima Tertutup",
    description:
      "Unit dipersiapkan melalui perawatan eksterior serta interior menyeluruh sebelum dikirimkan dengan armada pengangkut tertutup menuju garasi Anda.",
  },
];

const METRICS = [
  { value: "No. 1", label: "Showroom Terkurasi" },
  { value: "150+", label: "Unit Terjual" },
  { value: "150 Titik", label: "Standar Inspeksi" },
  { value: "Est. 2026", label: "Jalan Braga, Bandung" },
];

export default function TentangKamiPage() {
  const pageRef = useRef<HTMLElement>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-hero-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
      });

      gsap.utils.toArray<HTMLElement>(".about-section-reveal").forEach((el) => {
        gsap.from(el, {
          y: 30,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            once: true,
          },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % GALLERY_SLIDES.length);
    }, 4000);

    return () => window.clearInterval(timer);
  }, [currentSlide]);

  const handlePrevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? GALLERY_SLIDES.length - 1 : prev - 1
    );
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % GALLERY_SLIDES.length);
  };

  return (
    <main ref={pageRef} className="min-h-screen bg-[#141414] text-[#F4F3EF]">
      <Navbar />

      <section className="relative overflow-hidden bg-[#141414] pt-36 pb-20 md:pt-44 md:pb-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="about-hero-reveal flex items-center gap-3.5">
            <span className="h-[1.5px] w-8 bg-[#F4F3EF]/60" />
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#F4F3EF]/60">
              TENTANG NUVER
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="about-hero-reveal lg:col-span-8">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-medium leading-[1.12] tracking-tight text-[#F4F3EF]">
                Lebih dari sekadar ruang pamer otomotif.
              </h1>
            </div>

            <div className="about-hero-reveal lg:col-span-4">
              <p className="text-sm md:text-base font-light leading-relaxed text-[#F4F3EF]/65">
                Lahir di Jalan Braga, Kota Bandung pada tahun 2026 sebagai rumah
                kurasi mobil sport modern dan supercar bagi para kolektor di
                Indonesia.
              </p>
            </div>
          </div>

          <div className="about-hero-reveal mt-14 w-full">
            <div className="relative aspect-[3/2] w-full overflow-hidden bg-[#1B1B1B]">
              <div
                className="flex h-full w-full transition-transform duration-700 ease-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {GALLERY_SLIDES.map((slide) => (
                  <div key={slide.src} className="h-full w-full shrink-0">
                    <img
                      src={slide.src}
                      alt={slide.label}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-5 border-t border-[#F4F3EF]/12 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-6">
                <span className="font-michroma text-xs tracking-[0.22em] text-[#F4F3EF]">
                  0{currentSlide + 1}{" "}
                  <span className="text-[#F4F3EF]/35">
                    / 0{GALLERY_SLIDES.length}
                  </span>
                </span>

                <div className="hidden sm:block h-3.5 w-[1px] bg-[#F4F3EF]/15" />

                <p className="text-xs font-normal tracking-wide text-[#F4F3EF]/70">
                  {GALLERY_SLIDES[currentSlide].label}
                  <span className="mx-2 text-[#F4F3EF]/25">/</span>
                  <span className="text-[#F4F3EF]/50">
                    {GALLERY_SLIDES[currentSlide].caption}
                  </span>
                </p>
              </div>

              <div className="flex items-center justify-between gap-6 sm:justify-end">
                <div className="flex items-center gap-2">
                  {GALLERY_SLIDES.map((slide, index) => (
                    <button
                      key={slide.label}
                      type="button"
                      onClick={() => setCurrentSlide(index)}
                      aria-label={`Slide ${index + 1}`}
                      className={`h-[2px] transition-all duration-500 ${
                        index === currentSlide
                          ? "w-10 bg-[#F4F3EF]"
                          : "w-5 bg-[#F4F3EF]/25 hover:bg-[#F4F3EF]/55"
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrevSlide}
                    aria-label="Foto sebelumnya"
                    className="flex h-10 w-10 items-center justify-center border border-[#F4F3EF]/25 text-[#F4F3EF] hover:border-[#F4F3EF] hover:bg-[#F4F3EF] hover:text-[#141414] transition-all duration-300"
                  >
                    <ArrowLeft className="h-4 w-4 stroke-[1.6]" />
                  </button>

                  <button
                    type="button"
                    onClick={handleNextSlide}
                    aria-label="Foto berikutnya"
                    className="flex h-10 w-10 items-center justify-center border border-[#F4F3EF]/25 text-[#F4F3EF] hover:border-[#F4F3EF] hover:bg-[#F4F3EF] hover:text-[#141414] transition-all duration-300"
                  >
                    <ArrowRight className="h-4 w-4 stroke-[1.6]" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#F4F3EF] py-24 md:py-32 text-[#181818]">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="about-section-reveal grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#181818]/55">
                01 / FILOSOFI KAMI
              </p>
              <h2 className="mt-4 text-3xl sm:text-4xl font-semibold leading-[1.15] tracking-tight text-[#181818]">
                Kurasi tanpa kompromi di setiap detail.
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-6 text-base md:text-lg font-normal leading-relaxed text-[#181818]/80">
              <p>
                Di NUVER, kami percaya bahwa memiliki mobil sport atau supercar
                bukan sekadar transaksi, melainkan tentang ketenangan pikiran
                terhadap keaslian unit dan kualitas rekayasa yang Anda bawa
                pulang ke garasi.
              </p>
              <p>
                Kami memusatkan perhatian pada enam pabrikan ikonik dunia yaitu
                Porsche, Ferrari, McLaren, BMW, Mercedes-Benz, dan Audi. Alih-alih
                mengejar kuantitas, kami hanya menampilkan unit dengan spesifikasi
                terbaik, jarak tempuh terawat, serta dokumentasi servis yang jelas.
              </p>
            </div>
          </div>

          <div className="about-section-reveal mt-20 grid grid-cols-2 gap-y-10 gap-x-6 border-t border-[#181818]/15 pt-12 lg:grid-cols-4">
            {METRICS.map((item, index) => (
              <div
                key={item.label}
                className={
                  index !== METRICS.length - 1
                    ? "lg:border-r lg:border-[#181818]/15 lg:pr-6"
                    : ""
                }
              >
                <p className="font-michroma text-xl sm:text-2xl md:text-3xl text-[#181818]">
                  {item.value}
                </p>
                <p className="mt-2.5 text-[10px] md:text-[11px] font-medium uppercase tracking-[0.22em] text-[#181818]/60">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-[#141414] py-24 md:py-32 text-[#F4F3EF]">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="about-section-reveal max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#F4F3EF]/55">
              02 / STANDAR KURASI
            </p>
            <h2 className="mt-4 text-3xl sm:text-4xl font-medium leading-[1.15] tracking-tight text-[#F4F3EF]">
              Tiga tahapan ketat sebelum sebuah unit hadir di galeri.
            </h2>
          </div>

          <div className="about-section-reveal mt-16 grid grid-cols-1 gap-10 border-t border-[#F4F3EF]/15 pt-12 lg:grid-cols-3 lg:gap-0">
            {CURATION_STEPS.map((step, index) => (
              <div
                key={step.number}
                className={`${
                  index !== CURATION_STEPS.length - 1
                    ? "lg:border-r lg:border-[#F4F3EF]/15 lg:pr-10"
                    : ""
                } ${index !== 0 ? "lg:pl-10" : ""}`}
              >
                <p className="font-michroma text-sm tracking-[0.2em] text-[#F4F3EF]/45">
                  {step.number}
                </p>
                <h3 className="mt-5 text-lg md:text-xl font-medium tracking-tight text-[#F4F3EF]">
                  {step.title}
                </h3>
                <p className="mt-4 text-sm font-light leading-relaxed text-[#F4F3EF]/65">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-[#F4F3EF] py-24 md:py-28 text-[#181818]">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="about-section-reveal flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#181818]/55">
                03 / KUNJUNGAN PRIVAT
              </p>
              <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-semibold leading-[1.14] tracking-tight text-[#181818]">
                Temukan unit berikutnya untuk garasi Anda bersama tim spesialis
                kami.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/koleksi"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#181818] px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#F4F3EF] hover:bg-[#2C2C2C] transition-all duration-300"
              >
                <span>Jelajahi Koleksi</span>
                <ArrowUpRight className="h-4 w-4 stroke-[1.8] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                href="/kontak"
                className="inline-flex items-center gap-2.5 rounded-full border border-[#181818]/30 px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#181818] hover:border-[#181818] hover:bg-[#181818] hover:text-[#F4F3EF] transition-all duration-300"
              >
                <span>Jadwalkan Kunjungan</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

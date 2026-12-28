"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import Navbar from "@/components/layout/Navbar";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/layout/Footer";
import { ArrowUpRight } from "lucide-react";

export default function KontakPage() {
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-hero-reveal", {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
      });
    }, headerRef);

    return () => ctx.revert();
  }, []);

  return (
    <main className="min-h-screen bg-[#141414] text-[#F4F3EF]">
      <Navbar />

      <section
        ref={headerRef}
        className="w-full bg-[#141414] pt-36 pb-16 md:pt-44 md:pb-20"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="contact-hero-reveal flex items-center gap-3.5">
            <span className="h-[1.5px] w-8 bg-[#F4F3EF]/60" />
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#F4F3EF]/60">
              HUBUNGI NUVER
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="contact-hero-reveal lg:col-span-7">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-medium leading-[1.12] tracking-tight text-[#F4F3EF]">
                Jadwalkan kunjungan privat Anda.
              </h1>
            </div>

            <div className="contact-hero-reveal lg:col-span-5">
              <p className="text-sm md:text-base font-light leading-relaxed text-[#F4F3EF]/65">
                Konsultasikan pencarian spesifikasi langka, permintaan inspeksi
                langsung, atau atur jadwal kunjungan tertutup di galeri kami.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />

      <section className="w-full bg-[#F4F3EF] pb-20 md:pb-24 text-[#181818]">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="border-t border-[#181818]/12 pt-14">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#181818]/50">
                  LOKASI SHOWROOM
                </p>
                <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-[#181818]">
                  Jalan Braga, Sumur Bandung
                </h2>
              </div>

              <a
                href="https://maps.google.com/?q=Jalan+Braga+Bandung"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 border-b border-[#181818]/30 pb-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[#181818] hover:border-[#181818] transition-colors w-fit"
              >
                <span>Buka di Google Maps</span>
                <ArrowUpRight className="h-4 w-4 stroke-[1.8] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            <div className="h-[360px] md:h-[420px] w-full overflow-hidden border border-[#181818]/12">
              <iframe
                title="Lokasi Showroom NUVER Jalan Braga Bandung"
                src="https://www.google.com/maps?q=Jalan+Braga,+Kota+Bandung,+Jawa+Barat&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

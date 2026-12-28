"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";

const BRAND_LINKS = [
  { label: "Porsche", href: "/koleksi" },
  { label: "Ferrari", href: "/koleksi" },
  { label: "BMW", href: "/koleksi" },
  { label: "McLaren", href: "/koleksi" },
  { label: "Mercedes-AMG", href: "/koleksi" },
  { label: "Audi RS", href: "/koleksi" },
];

const DISCOVER_LINKS = [
  { label: "Koleksi Tersedia", href: "/koleksi" },
  { label: "Unit Unggulan", href: "/#koleksi" },
  { label: "Jadwalkan Kunjungan", href: "/kontak" },
  { label: "Konsultasi Pembelian", href: "/kontak" },
];

const COMPANY_LINKS = [
  { label: "Beranda", href: "/" },
  { label: "Tentang NUVER", href: "/tentang-kami" },
  { label: "Lokasi Showroom", href: "/kontak" },
  { label: "Hubungi Kami", href: "/kontak" },
];

export default function Footer() {
  return (
    <footer className="relative w-full overflow-hidden bg-[#111111] border-t border-[#F4F3EF]/10 pt-20 pb-12 text-[#F4F3EF]">
      <div className="pointer-events-none select-none absolute -bottom-10 left-1/2 -translate-x-1/2 font-michroma text-[120px] sm:text-[180px] md:text-[240px] leading-none tracking-[0.2em] text-[#F4F3EF]/[0.025] whitespace-nowrap">
        NUVER
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="font-michroma text-2xl font-normal tracking-[0.22em] text-[#F4F3EF]"
            >
              NUVER
            </Link>

            <p className="mt-5 max-w-sm text-sm font-light leading-relaxed text-[#F4F3EF]/60">
              Didirikan pada tahun 2026 dengan lebih dari 150 unit terjual
              melalui kurasi inventaris otomotif kelas dunia di Jalan Braga,
              Kota Bandung.
            </p>

            <div className="mt-8 space-y-2.5">
              <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#F4F3EF]/40">
                KUNJUNGI SHOWROOM
              </p>
              <p className="text-sm font-light text-[#F4F3EF]/85">
                Jalan Braga, Kota Bandung, Jawa Barat 40111
              </p>
              <a
                href="tel:08123456789"
                className="inline-flex items-center gap-2 pt-1 text-sm font-medium tracking-wider text-[#F4F3EF] hover:text-[#F4F3EF]/75 transition-colors"
              >
                <Phone className="h-3.5 w-3.5 stroke-[1.8]" />
                <span>08123456789</span>
              </a>
              <a
                href="mailto:info@nuver.id"
                className="block text-sm font-light text-[#F4F3EF]/60 hover:text-[#F4F3EF] transition-colors"
              >
                info@nuver.id
              </a>
            </div>

            <div className="mt-8 flex items-center gap-2.5">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#F4F3EF]/10 bg-[#F4F3EF]/[0.03] text-[#F4F3EF]/55 hover:border-[#F4F3EF]/30 hover:bg-[#F4F3EF]/10 hover:text-[#F4F3EF] transition-all duration-300"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-none stroke-current stroke-[1.8]"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>

              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
                aria-label="TikTok"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#F4F3EF]/10 bg-[#F4F3EF]/[0.03] text-[#F4F3EF]/55 hover:border-[#F4F3EF]/30 hover:bg-[#F4F3EF]/10 hover:text-[#F4F3EF] transition-all duration-300"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              </a>

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#F4F3EF]/10 bg-[#F4F3EF]/[0.03] text-[#F4F3EF]/55 hover:border-[#F4F3EF]/30 hover:bg-[#F4F3EF]/10 hover:text-[#F4F3EF] transition-all duration-300"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#F4F3EF]/40">
                MEREK
              </p>
              <ul className="mt-6 space-y-3.5">
                {BRAND_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="group inline-flex items-center gap-1 text-sm font-light text-[#F4F3EF]/70 hover:text-[#F4F3EF] transition-colors"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#F4F3EF]/40">
                EKSPLORASI
              </p>
              <ul className="mt-6 space-y-3.5">
                {DISCOVER_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="group inline-flex items-center gap-1 text-sm font-light text-[#F4F3EF]/70 hover:text-[#F4F3EF] transition-colors"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#F4F3EF]/40">
                SHOWROOM
              </p>
              <ul className="mt-6 space-y-3.5">
                {COMPANY_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="group inline-flex items-center gap-1 text-sm font-light text-[#F4F3EF]/70 hover:text-[#F4F3EF] transition-colors"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-[#F4F3EF]/10 pt-6 text-[11px] font-normal uppercase tracking-[0.2em] text-[#F4F3EF]/35 sm:flex-row sm:items-center">
          <p>© 2026 NUVER INDONESIA, SELURUH HAK CIPTA DILINDUNGI</p>
          <div className="flex items-center gap-3">
            <a
              href="#syarat"
              className="hover:text-[#F4F3EF]/80 transition-colors"
            >
              SYARAT & KETENTUAN
            </a>
            <span>/</span>
            <a
              href="#privasi"
              className="hover:text-[#F4F3EF]/80 transition-colors"
            >
              PRIVASI
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

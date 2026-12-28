"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";

const INQUIRY_TOPICS = [
  "Kunjungan Privat",
  "Pencarian Unit",
  "Konsultasi Koleksi",
];

const HOURS = [
  { day: "Senin - Kamis", time: "10:00 - 21:00", open: true },
  { day: "Jumat", time: "14:00 - 21:00", open: true },
  { day: "Sabtu", time: "10:00 - 21:00", open: true },
  { day: "Minggu", time: "Tutup", open: false },
];

export default function ContactSection() {
  const [selectedTopic, setSelectedTopic] = useState(INQUIRY_TOPICS[0]);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    e.currentTarget.reset();
  };

  return (
    <section
      id="kontak"
      className="w-full bg-[#F4F3EF] py-16 md:py-20 text-[#181818]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="divide-y divide-[#181818]/20 border-y border-[#181818]/20">
              <div className="py-7">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#181818]/75">
                  ALAMAT GALERI
                </p>
                <p className="mt-3 text-base font-medium leading-relaxed text-[#181818]">
                  Jalan Braga, Kecamatan Sumur Bandung, Kota Bandung, Jawa Barat
                  40111
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 py-7 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#181818]/75">
                    TELEPON
                  </p>
                  <a
                    href="tel:08123456789"
                    className="mt-3 inline-block text-base font-semibold text-[#181818] hover:underline underline-offset-4 transition-all"
                  >
                    08123456789
                  </a>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#181818]/75">
                    EMAIL
                  </p>
                  <a
                    href="mailto:info@nuver.id"
                    className="mt-3 inline-block text-base font-semibold text-[#181818] hover:underline underline-offset-4 transition-all"
                  >
                    info@nuver.id
                  </a>
                </div>
              </div>

              <div className="py-7">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#181818]/75">
                  JAM OPERASIONAL
                </p>
                <div className="mt-4 space-y-3 text-base">
                  {HOURS.map((item) => (
                    <div
                      key={item.day}
                      className="flex items-center justify-between"
                    >
                      <span className="font-normal text-[#181818]/85">
                        {item.day}
                      </span>
                      <span
                        className={
                          item.open
                            ? "font-semibold text-[#181818]"
                            : "font-medium text-[#181818]/60"
                        }
                      >
                        {item.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="py-7">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#181818]/75">
                  SOSIAL MEDIA
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="flex h-12 w-12 items-center justify-center border border-[#181818]/30 bg-transparent text-[#181818] hover:border-[#181818] hover:bg-[#181818] hover:text-[#F4F3EF] transition-all duration-300"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5 fill-none stroke-current stroke-[1.8]"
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
                    className="flex h-12 w-12 items-center justify-center border border-[#181818]/30 bg-transparent text-[#181818] hover:border-[#181818] hover:bg-[#181818] hover:text-[#F4F3EF] transition-all duration-300"
                  >
                    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                    </svg>
                  </a>

                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                    className="flex h-12 w-12 items-center justify-center border border-[#181818]/30 bg-transparent text-[#181818] hover:border-[#181818] hover:bg-[#181818] hover:text-[#F4F3EF] transition-all duration-300"
                  >
                    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 lg:border-l lg:border-[#181818]/20 lg:pl-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#181818]/75">
              FORMULIR KONSULTASI
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-[#181818]">
              Sampaikan kebutuhan Anda.
            </h2>

            <form onSubmit={handleSubmit} className="mt-9 space-y-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#181818]/80">
                  KEPERLUAN
                </p>
                <div className="mt-3.5 flex flex-wrap gap-3">
                  {INQUIRY_TOPICS.map((topic) => {
                    const isActive = selectedTopic === topic;
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => setSelectedTopic(topic)}
                        className={`px-5 py-3 text-sm font-medium tracking-wide border transition-all duration-300 ${
                          isActive
                            ? "border-[#181818] bg-[#181818] text-[#F4F3EF]"
                            : "border-[#181818]/35 bg-transparent text-[#181818] hover:border-[#181818] hover:bg-[#EAE8E2]"
                        }`}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#181818]/80"
                  >
                    NAMA LENGKAP
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Masukkan nama Anda"
                    className="mt-2.5 w-full border-b-2 border-[#181818]/35 bg-[#EAE8E2]/60 px-4 py-3.5 text-base font-medium text-[#181818] placeholder-[#181818]/55 outline-none focus:border-[#181818] focus:bg-[#EAE8E2] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#181818]/80"
                  >
                    ALAMAT EMAIL
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="nama@email.com"
                    className="mt-2.5 w-full border-b-2 border-[#181818]/35 bg-[#EAE8E2]/60 px-4 py-3.5 text-base font-medium text-[#181818] placeholder-[#181818]/55 outline-none focus:border-[#181818] focus:bg-[#EAE8E2] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#181818]/80"
                >
                  NOMOR TELEPON
                </label>
                <div className="mt-2.5 flex items-center border-b-2 border-[#181818]/35 bg-[#EAE8E2]/60 px-4 py-3.5 focus-within:border-[#181818] focus-within:bg-[#EAE8E2] transition-colors">
                  <span className="shrink-0 whitespace-nowrap border-r border-[#181818]/25 pr-3.5 mr-3.5 text-base font-semibold text-[#181818]/85">
                    +62
                  </span>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    placeholder="812 3456 789"
                    className="w-full bg-transparent text-base font-medium text-[#181818] placeholder-[#181818]/55 outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#181818]/80"
                >
                  PESAN & UNIT YANG DIMINATI
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  placeholder="Tuliskan model yang Anda cari atau waktu kunjungan yang diinginkan"
                  className="mt-2.5 w-full resize-none border-b-2 border-[#181818]/35 bg-[#EAE8E2]/60 px-4 py-3.5 text-base font-medium text-[#181818] placeholder-[#181818]/55 outline-none focus:border-[#181818] focus:bg-[#EAE8E2] transition-colors"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  className="group inline-flex items-center gap-3 bg-[#181818] px-9 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#F4F3EF] hover:bg-[#2E2E2E] active:scale-[0.99] transition-all duration-300"
                >
                  <span>Kirim Permintaan</span>
                  <ArrowUpRight className="h-4 w-4 stroke-[2] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                {submitted && (
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-[#181818]">
                    <Check className="h-4 w-4 stroke-[2.2]" />
                    Permintaan diterima, tim kami segera menghubungi Anda.
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

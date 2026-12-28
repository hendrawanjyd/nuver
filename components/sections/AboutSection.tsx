"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-fade", {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="tentang"
      className="relative w-full overflow-hidden bg-[#141414] py-24 md:py-32 lg:py-36 text-[#F4F3EF]"
    >
      <div className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-[56%]">
        <img
          src="/assets/interior/aboutfoto.png"
          alt="NUVER Showroom Supercar"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-y-0 left-0 w-72 bg-gradient-to-r from-[#141414] via-[#141414]/80 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#141414] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#141414] to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-xl">
          <div className="about-fade flex items-center gap-3.5">
            <span className="h-[1.5px] w-8 bg-[#F4F3EF]/60" />
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#F4F3EF]/60">
              DESTINASI MOBIL MEWAH UTAMA INDONESIA
            </p>
          </div>

          <h2 className="about-fade mt-5 font-michroma text-3xl sm:text-4xl md:text-5xl font-normal tracking-[0.18em] text-[#F4F3EF]">
            NUVER
          </h2>

          <div className="about-fade mt-7 space-y-5 text-sm md:text-[15px] font-light leading-relaxed text-[#F4F3EF]/65">
            <p>
              NUVER hadir sebagai showroom otomotif eksklusif dengan kurasi
              mobil sport modern dan supercar pilihan dari{" "}
              <span className="font-medium text-[#F4F3EF]">Porsche</span>,{" "}
              <span className="font-medium text-[#F4F3EF]">Ferrari</span>,{" "}
              <span className="font-medium text-[#F4F3EF]">McLaren</span>,{" "}
              <span className="font-medium text-[#F4F3EF]">BMW</span>,{" "}
              <span className="font-medium text-[#F4F3EF]">Mercedes-Benz</span>,
              dan <span className="font-medium text-[#F4F3EF]">Audi</span>.
            </p>

            <p>
              Setiap unit melewati inspeksi menyeluruh demi menjaga performa
              mesin, keaslian, serta standar terbaik bagi para antusias dan
              kolektor di Indonesia.
            </p>
          </div>

          <div className="about-fade mt-12 grid grid-cols-3 gap-6 border-t border-[#F4F3EF]/12 pt-8">
            <div className="border-r border-[#F4F3EF]/12 pr-4">
              <p className="font-michroma text-lg sm:text-xl md:text-2xl text-[#F4F3EF]">
                <span className="text-[#F4F3EF]/50">No.</span>1
              </p>
              <p className="mt-2 text-[9px] sm:text-[10px] font-normal uppercase tracking-[0.2em] text-[#F4F3EF]/45">
                SHOWROOM TERKURASI
              </p>
            </div>

            <div className="border-r border-[#F4F3EF]/12 pr-4">
              <p className="font-michroma text-lg sm:text-xl md:text-2xl text-[#F4F3EF]">
                150+
              </p>
              <p className="mt-2 text-[9px] sm:text-[10px] font-normal uppercase tracking-[0.2em] text-[#F4F3EF]/45">
                UNIT TERJUAL
              </p>
            </div>

            <div>
              <p className="font-michroma text-lg sm:text-xl md:text-2xl text-[#F4F3EF]">
                <span className="text-[#F4F3EF]/50">Est.</span> 2026
              </p>
              <p className="mt-2 text-[9px] sm:text-[10px] font-normal uppercase tracking-[0.2em] text-[#F4F3EF]/45">
                JALAN BRAGA, BANDUNG
              </p>
            </div>
          </div>
        </div>

        <div className="about-fade relative mt-12 block lg:hidden overflow-hidden">
          <img
            src="/assets/interior/aboutfoto.png"
            alt="NUVER Showroom Supercar"
            className="w-full h-auto object-cover"
          />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#141414] to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#141414] to-transparent" />
        </div>
      </div>
    </section>
  );
}

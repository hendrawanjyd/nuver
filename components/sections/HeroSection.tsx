"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const isUserPausedRef = useRef(false);
  const isInViewRef = useRef(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isVideoReady, setIsVideoReady] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    const frameId = window.requestAnimationFrame(() => {
      if (video.readyState >= 2) {
        setIsVideoReady(true);
      }
      if (video.paused && !document.hidden && !isUserPausedRef.current) {
        video.play().catch(() => {});
      }
    });

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInViewRef.current = entry.isIntersecting;
        if (
          entry.isIntersecting &&
          !document.hidden &&
          !isUserPausedRef.current
        ) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.1 }
    );

    const handleVisibilityChange = () => {
      if (document.hidden) {
        video.pause();
      } else if (isInViewRef.current && !isUserPausedRef.current) {
        video.play().catch(() => {});
      }
    };

    observer.observe(section);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.cancelAnimationFrame(frameId);
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      isUserPausedRef.current = true;
      video.pause();
      setIsPlaying(false);
    } else {
      isUserPausedRef.current = false;
      video.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="beranda"
      className="relative h-[100svh] w-full overflow-hidden bg-[#141414] text-[#FCF9F9] [contain:layout_paint]"
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 skeleton-hero transition-opacity duration-700 ${
          isVideoReady ? "opacity-0" : "opacity-100"
        }`}
      />

      <video
        ref={videoRef}
        src="/assets/hero/herosectionporsche.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        disableRemotePlayback
        onLoadedData={() => setIsVideoReady(true)}
        onCanPlay={() => setIsVideoReady(true)}
        onPlaying={() => setIsVideoReady(true)}
        className={`pointer-events-none absolute inset-0 h-full w-full object-cover transform-gpu transition-opacity duration-700 ${
          isVideoReady ? "opacity-100" : "opacity-0"
        }`}
      />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#181818]/85 via-transparent to-[#181818]/40" />

      <div
        aria-hidden={isVideoReady}
        className={`pointer-events-none absolute top-[42%] left-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-3.5 transition-opacity duration-500 ${
          isVideoReady ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="h-[1.5px] w-36 overflow-hidden bg-[#F4F3EF]/15">
          <div className="hero-loading-bar h-full w-1/3 bg-[#F4F3EF]/80" />
        </div>
        <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.28em] text-[#F4F3EF]/75 whitespace-nowrap">
          Memuat Visual
        </p>
      </div>

      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-20 md:px-12 md:pb-24">
        <div className="max-w-xl">
          <h1 className="text-[28px] font-light tracking-tight leading-[1.2] sm:text-4xl md:text-[42px] text-[#FCF9F9]">
            Temukan Mobil Sport
            <br />
            Impian Anda
          </h1>

          <div className="mt-6">
            <a
              href="#koleksi"
              className="group inline-flex items-center gap-2 rounded-full bg-[#FCF9F9]/15 backdrop-blur-md border border-[#FCF9F9]/30 px-6 py-3 text-[12px] font-light tracking-wider text-[#FCF9F9] hover:bg-[#181818]/55 hover:border-[#FCF9F9]/15 hover:text-[#FCF9F9]/80 active:scale-95 transition-all duration-300"
            >
              <span>Jelajahi Koleksi</span>
              <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.5] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? "Jeda Video" : "Putar Video"}
        className="absolute bottom-8 right-6 md:right-12 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-[#FCF9F9]/15 backdrop-blur-md border border-[#FCF9F9]/25 text-[#FCF9F9] hover:bg-[#181818]/55 hover:border-[#FCF9F9]/15 hover:text-[#FCF9F9]/80 active:scale-95 transition-all duration-300"
      >
        {isPlaying ? (
          <Pause className="h-3.5 w-3.5" />
        ) : (
          <Play className="h-3.5 w-3.5 ml-0.5" />
        )}
      </button>
    </section>
  );
}

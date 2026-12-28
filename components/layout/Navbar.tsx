"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/constants";
import { Search, Menu, X } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const syncScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 30);

      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setIsVisible(false);
        setMobileMenuOpen(false);
      } else {
        setIsVisible(true);
      }

      lastScrollY = currentScrollY;
    };

    const frameId = window.requestAnimationFrame(() => {
      setIsScrolled(window.scrollY > 30);
      setIsVisible(true);
    });

    window.addEventListener("scroll", syncScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", syncScroll);
    };
  }, [pathname]);

  const handleNavClick = () => {
    window.dispatchEvent(new Event("nuver-reset-koleksi"));
    setMobileMenuOpen(false);
  };

  const showBackdrop = !isHomePage || isScrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 py-6 transition-transform duration-300 ${
        isVisible ? "translate-y-0" : "-translate-y-full pointer-events-none"
      } ${
        showBackdrop
          ? "bg-[#181818]/85 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="relative mx-auto flex max-w-7xl items-center justify-between px-6 md:px-12">
        <Link
          href="/#beranda"
          onClick={handleNavClick}
          className="font-michroma text-lg md:text-xl font-normal tracking-[0.22em] text-[#F4F3EF]"
        >
          NUVER
        </Link>

        <nav
          onMouseLeave={() => setHoveredNav(null)}
          className="hidden lg:flex items-center gap-9 absolute left-1/2 -translate-x-1/2"
        >
          {NAV_LINKS.map((item) => {
            const isDimmed = hoveredNav !== null && hoveredNav !== item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                onMouseEnter={() => setHoveredNav(item.href)}
                className={`text-sm font-medium tracking-tight transition-colors duration-300 ${
                  isDimmed ? "text-[#F4F3EF]/45" : "text-[#F4F3EF]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center">
          <button
            aria-label="Cari Mobil"
            className="text-[#F4F3EF] hover:text-[#F4F3EF]/60 transition-colors duration-300"
          >
            <Search className="h-5 w-5 stroke-[1.8]" />
          </button>
        </div>

        <div className="flex items-center gap-4 lg:hidden">
          <button
            aria-label="Cari Mobil"
            className="text-[#F4F3EF] hover:text-[#F4F3EF]/60 transition-colors duration-300"
          >
            <Search className="h-5 w-5 stroke-[1.8]" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
            className="text-[#F4F3EF]"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6 stroke-[1.8]" />
            ) : (
              <Menu className="h-6 w-6 stroke-[1.8]" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#181818]/95 backdrop-blur-md px-6 py-6 mt-4">
          <nav className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="text-base font-medium tracking-tight text-[#F4F3EF] hover:text-[#F4F3EF]/60 transition-colors duration-300"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

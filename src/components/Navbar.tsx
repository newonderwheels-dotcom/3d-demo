"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Smartphone, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandLogo } from "./BrandLogo";

interface NavbarProps {
  onOpenBooking?: () => void;
  minimalBack?: boolean;
}

const NAV_LINKS = [
  { label: "About Us", href: "/#app" },
  { label: "Cars", href: "/#fleet" },
  { label: "Features", href: "/#features" },
  { label: "Help", href: "/#footer" },
];

export function Navbar({ onOpenBooking, minimalBack = false }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/88 backdrop-blur-xl border-b border-[#EAEAEA]/80 shadow-[0_1px_18px_rgba(0,0,0,0.03)]"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[76px] max-w-[1280px] items-center justify-between px-6 md:px-10">
          {/* Left: Brand mark */}
          <Link
            href="/"
            className="flex items-center gap-2.5 text-[18px] font-bold tracking-[-0.03em] text-[#0A0A0C] transition-opacity hover:opacity-80"
          >
            <BrandLogo size={24} />
            <span>Unique</span>
          </Link>

          {/* Right: Links + Primary Action */}
          <div className="hidden md:flex items-center gap-9">
            <nav className="flex items-center gap-8" aria-label="Primary">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-[13.5px] font-medium text-[#2A2A2E] transition-colors hover:text-[#0A0A0C] relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#0A0A0C] after:transition-all hover:after:w-full"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {minimalBack ? (
              <Link
                href="/#fleet"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0A0A0C] px-5 py-2.5 text-[13px] font-semibold text-white shadow-[0_8px_20px_rgba(10,10,12,0.14)] transition-all hover:bg-[#1E1E22] hover:-translate-y-0.5"
              >
                Explore Fleet
              </Link>
            ) : (
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#0A0A0C] px-5 py-2.5 text-[13px] font-semibold text-white shadow-[0_8px_20px_rgba(10,10,12,0.14)] transition-all hover:bg-[#1E1E22] hover:-translate-y-0.5 active:translate-y-0"
              >
                <Smartphone className="h-3.5 w-3.5" strokeWidth={2.2} />
                <span>Book a Car</span>
              </button>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-xl border border-[#EAEAEA] bg-white/90 text-[#0A0A0C]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed inset-x-0 top-[76px] z-40 border-b border-[#EAEAEA] bg-white/98 backdrop-blur-xl px-6 py-6 shadow-xl md:hidden"
          >
            <nav className="flex flex-col gap-4">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-[16px] font-medium text-[#0A0A0C] py-1.5"
                >
                  {item.label}
                </Link>
              ))}
              {onOpenBooking ? (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenBooking();
                  }}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#0A0A0C] px-5 py-3.5 text-[14px] font-semibold text-white"
                >
                  <Smartphone className="h-4 w-4" />
                  <span>Book a Car</span>
                </button>
              ) : (
                <Link
                  href="/#fleet"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 inline-flex items-center justify-center rounded-xl bg-[#0A0A0C] px-5 py-3.5 text-[14px] font-semibold text-white"
                >
                  Explore Fleet
                </Link>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

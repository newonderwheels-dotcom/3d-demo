"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Check } from "lucide-react";
import { BrandLogo } from "./BrandLogo";

gsap.registerPlugin(ScrollTrigger);

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cols = footerRef.current?.querySelectorAll(".footer-col-reveal");
      if (cols && cols.length > 0) {
        gsap.from(cols, {
          y: 26,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 92%",
            toggleActions: "play none none reverse",
          },
        });
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer id="footer" ref={footerRef} className="bg-[#FFFFFF] pt-12 pb-16">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end">
          <div className="footer-col-reveal md:col-span-4 flex items-center gap-6 text-[13px] font-medium text-[#2A2A2E]">
            <Link href="/#footer" className="hover:text-[#0A0A0C] transition-colors">
              Terms
            </Link>
            <Link href="/#footer" className="hover:text-[#0A0A0C] transition-colors">
              Privacy
            </Link>
          </div>

          <div className="footer-col-reveal md:col-span-4 flex flex-col gap-3 text-[14px] font-medium text-[#18181B] md:pl-12">
            <Link href="/#app" className="w-fit hover:opacity-70 transition-opacity">
              About Us
            </Link>
            <Link href="/#fleet" className="w-fit hover:opacity-70 transition-opacity">
              Cars
            </Link>
            <Link href="/#features" className="w-fit hover:opacity-70 transition-opacity">
              Features
            </Link>
            <Link href="/#footer" className="w-fit hover:opacity-70 transition-opacity">
              Help
            </Link>
          </div>

          <div className="footer-col-reveal md:col-span-4 flex flex-col items-start md:items-end">
            <div className="w-full max-w-[290px]">
              <p className="text-[13px] font-semibold text-[#0A0A0C] mb-3">
                Subscribe to News
              </p>
              <form onSubmit={handleSubscribe} className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder="Your e-mail"
                  aria-label="Your e-mail"
                  className="w-full rounded-[10px] bg-[#F5F5F7] py-3 pl-4 pr-11 text-[13px] text-[#0A0A0C] placeholder:text-[#98989F] outline-none transition-all focus:ring-1 focus:ring-black/15"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="absolute right-2 top-1/2 -translate-y-1/2 flex h-7 w-7 cursor-pointer items-center justify-center text-[#0A0A0C] transition-opacity hover:opacity-65"
                >
                  {subscribed ? (
                    <Check className="h-4 w-4 text-[#168A4A]" />
                  ) : (
                    <ArrowRight className="h-4 w-4" />
                  )}
                </button>
              </form>
              {subscribed && (
                <p className="mt-1.5 text-[11px] font-medium text-[#168A4A]">
                  Subscribed to updates.
                </p>
              )}

              <Link
                href="/"
                aria-label="Back to top"
                className="mt-5 inline-flex opacity-95 hover:opacity-100"
              >
                <BrandLogo size={22} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

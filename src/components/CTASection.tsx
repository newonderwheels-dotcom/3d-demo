"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { Smartphone } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface CTASectionProps {
  onOpenBooking: () => void;
}

export function CTASection({ onOpenBooking }: CTASectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!bannerRef.current) return;
      gsap.fromTo(
        bannerRef.current,
        { scale: 0.93, y: 42, opacity: 0.94 },
        {
          scale: 1,
          y: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 95%",
            end: "center 72%",
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <section ref={sectionRef} className="relative bg-[#FFFFFF] py-8 md:py-12">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div
          ref={bannerRef}
          onMouseMove={handleMove}
          className="relative overflow-hidden rounded-[26px] bg-[#0A0A0C] px-6 py-16 md:px-12 md:py-[78px] text-center shadow-[0_34px_72px_-26px_rgba(10,10,12,0.45)] will-change-transform"
        >
          {/* Pointer-reactive ambient obsidian sheen */}
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-500"
            style={{
              background: `radial-gradient(circle 420px at ${spot.x}% ${spot.y}%, rgba(255,255,255,0.09), transparent 65%)`,
            }}
            aria-hidden="true"
          />

          {/* Continuous rotating orbital arcs matching hero */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none absolute -right-14 -bottom-24 h-[360px] w-[360px] rounded-full border border-white/[0.08]"
            aria-hidden="true"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 68, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none absolute -left-20 -top-24 h-[320px] w-[320px] rounded-full border border-white/[0.05]"
            aria-hidden="true"
          />

          <div
            className="pointer-events-none absolute right-[24%] bottom-[22%] h-[9px] w-[9px] rounded-full border border-white/20"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute right-[36%] top-[34%] h-[6px] w-[6px] rounded-full bg-white/15"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-[540px]">
            <h2 className="text-[clamp(1.95rem,3.6vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.032em] text-white">
              Drive with Unique Today
            </h2>
            <p className="mt-3.5 text-[14.5px] leading-[1.6] text-white/70">
              Pick your Indian rental car and explore our fleet
              <br className="hidden sm:block" /> — effortless &amp; transparent
            </p>

            <motion.button
              type="button"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={onOpenBooking}
              className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-[10px] bg-white px-6 py-3 text-[12.5px] font-semibold text-[#0A0A0C] shadow-[0_12px_28px_rgba(0,0,0,0.3)]"
            >
              <Smartphone className="h-3.5 w-3.5" strokeWidth={2.2} />
              <span>Book Now</span>
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}

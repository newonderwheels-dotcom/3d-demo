"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Clock, Headphones, ShieldCheck, Zap } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const FEATURES = [
  {
    title: "24-hour car delivery",
    icon: Clock,
    bg: "bg-[#EDF5EF]",
    iconColor: "text-[#2A6F43]",
    startY: 55,
  },
  {
    title: "24/7 technical support",
    icon: Headphones,
    bg: "bg-[#F5EEF3]",
    iconColor: "text-[#7A4B6C]",
    startY: 135,
  },
  {
    title: "All models have a premium package",
    icon: Zap,
    bg: "bg-[#EEF2FA]",
    iconColor: "text-[#3D5A98]",
    startY: 215,
  },
  {
    title: "Absolute confidentiality",
    icon: ShieldCheck,
    bg: "bg-[#F6F1EA]",
    iconColor: "text-[#7A613E]",
    startY: 295,
  },
];

export function FeaturesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  // EXACT cascading staircase wave from reference frame 00:06 -> 00:07-00:08!
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current.children,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.68,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: headerRef.current,
              start: "top 90%",
              once: true,
            },
          }
        );
      }

      const cardEls = sectionRef.current?.querySelectorAll(".feature-wave-card");
      cardEls?.forEach((el, idx) => {
        const startOffset = FEATURES[idx]?.startY ?? 100;
        gsap.fromTo(
          el,
          { y: startOffset, opacity: 0.15, rotateX: 8 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 85%",
              end: "center 52%",
              scrub: 0.65,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="features"
      ref={sectionRef}
      className="relative bg-[#FFFFFF] py-20 md:py-26"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div ref={headerRef} className="max-w-[490px]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A2A2AA]">
            TAKING CARE OF EVERY CLIENT
          </p>
          <h2 className="mt-3 text-[clamp(2.45rem,4.2vw,3.55rem)] font-bold leading-[1.06] tracking-[-0.04em] text-[#0A0A0C]">
            Key Features
          </h2>
          <p className="mt-4 text-[15px] leading-[1.6] text-[#4E4E56]">
            We are all about our client&apos;s comfort and safety. That&apos;s
            why we provide the best service you can imagine.
          </p>
        </div>

        <div
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          style={{ perspective: 1200 }}
        >
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="feature-wave-card group flex min-h-[248px] flex-col justify-between rounded-[24px] border border-[#EFEFF2] bg-white p-7 transition-shadow duration-300 hover:border-[#DCDCE2] hover:shadow-[0_24px_52px_-24px_rgba(10,10,12,0.14)] will-change-transform"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full ${feature.bg} ${feature.iconColor} transition-transform duration-300 group-hover:scale-110`}
                >
                  <Icon className="h-[19px] w-[19px]" strokeWidth={1.8} />
                </div>

                <h3 className="mt-16 text-[18.5px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#0A0A0C]">
                  {feature.title}
                </h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

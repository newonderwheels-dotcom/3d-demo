"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bell, Lock, MapPin, ShieldCheck, Smartphone, User } from "lucide-react";
import { formatINR, RENTAL_CARS } from "@/data/cars";

gsap.registerPlugin(ScrollTrigger);

interface ModernAppSectionProps {
  onOpenBooking: () => void;
}

export function ModernAppSection({ onOpenBooking }: ModernAppSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const phoneLeftRef = useRef<HTMLDivElement>(null);
  const phoneRightRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const [mouseTilt, setMouseTilt] = useState({ rx: 0, ry: 0, glare: 30 });

  const baleno = RENTAL_CARS[0];
  const hycross = RENTAL_CARS[1];

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!sectionRef.current || !phoneLeftRef.current || !phoneRightRef.current)
        return;

      // Scrubbed 3D swing-in + counter-parallax depth separation (frames 00:01-00:02)
      gsap.fromTo(
        phoneLeftRef.current,
        { y: 120, x: -55, rotateZ: 18, rotateY: 22, rotateX: 8, opacity: 0.35 },
        {
          y: -18,
          x: 0,
          rotateZ: 11,
          rotateY: 0,
          rotateX: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 88%",
            end: "center 48%",
            scrub: 0.85,
          },
        }
      );

      gsap.fromTo(
        phoneRightRef.current,
        { y: 165, x: 58, rotateZ: 4, rotateY: -22, rotateX: -6, opacity: 0.35 },
        {
          y: -26,
          x: 0,
          rotateZ: 11,
          rotateY: 0,
          rotateX: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 88%",
            end: "center 46%",
            scrub: 0.9,
          },
        }
      );

      if (copyRef.current) {
        gsap.from(copyRef.current.children, {
          y: 38,
          opacity: 0,
          duration: 0.78,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: copyRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setMouseTilt({
      rx: -ny * 8,
      ry: nx * 10,
      glare: ((nx + 1) / 2) * 100,
    });
  };

  return (
    <section
      id="app"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#FFFFFF] py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-16 px-6 md:grid-cols-2 md:gap-10 md:px-10">
        {/* Left: Twin 3D Extruded Metallic-Bezel Parallel iPhones */}
        <div
          onMouseMove={handleMove}
          onMouseLeave={() => setMouseTilt({ rx: 0, ry: 0, glare: 30 })}
          className="relative flex min-h-[520px] md:min-h-[580px] items-center justify-center"
          style={{ perspective: 1500 }}
        >
          {/* Ambient studio depth shadow */}
          <div
            className="pointer-events-none absolute h-[380px] w-[380px] rounded-full bg-gradient-to-br from-black/[0.05] via-transparent to-transparent blur-3xl"
            aria-hidden="true"
          />

          <div
            className="relative flex items-center justify-center transition-transform duration-300 ease-out"
            style={{
              transform: `rotateX(${mouseTilt.rx}deg) rotateY(${mouseTilt.ry}deg)`,
              transformStyle: "preserve-3d",
            }}
          >
            {/* Left-Lower Phone (exact sleek glossy bezel matching reference 00:01-00:02) */}
            <div
              ref={phoneLeftRef}
              style={{
                transformStyle: "preserve-3d",
                boxShadow: "0 34px 76px -22px rgba(10,10,12,0.34), 0 0 0 1px rgba(255,255,255,0.08) inset",
              }}
              className="relative z-10 -mr-12 sm:-mr-14 mt-28 w-[198px] sm:w-[224px] md:w-[238px] overflow-hidden rounded-[38px] border-[6px] border-[#0E0E11] bg-white p-2.5 will-change-transform"
            >
              {/* Glass reflection sheen tracking mouse */}
              <div
                className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-300"
                style={{
                  background: `linear-gradient(125deg, transparent 30%, rgba(255,255,255,0.22) ${mouseTilt.glare}%, transparent 70%)`,
                }}
              />

              <div className="mx-auto mb-2.5 h-3.5 w-16 rounded-full bg-[#0E0E11]" />

              <div className="space-y-2.5 px-1.5 pb-1">
                <div className="flex items-center justify-between text-[#0A0A0C]">
                  <span className="inline-flex items-center gap-1 text-[8.5px] font-medium text-[#7A7A82]">
                    <User className="h-2.5 w-2.5" /> Details
                  </span>
                  <span className="inline-flex items-center gap-1 text-[8.5px] font-medium text-[#7A7A82]">
                    <Bell className="h-2.5 w-2.5" /> Alerts
                  </span>
                </div>

                <div className="rounded-2xl bg-[#F5F5F7] p-2">
                  <p className="text-[11px] font-bold text-[#0A0A0C]">
                    {hycross.shortName}
                  </p>
                  <p className="text-[8.5px] text-[#7A7A82]">{hycross.brand}</p>
                  <img
                    src={hycross.image}
                    alt={hycross.name}
                    className="mt-1.5 h-[72px] w-full rounded-xl object-cover"
                  />
                </div>

                <div className="grid grid-cols-2 gap-1.5">
                  <div className="rounded-xl bg-[#F6F6F8] p-2">
                    <p className="text-[8px] text-[#7A7A82]">Trip Timer</p>
                    <p className="text-[15px] font-bold tabular-nums text-[#0A0A0C]">
                      06:28
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#F6F6F8] p-2">
                    <p className="text-[8px] text-[#7A7A82]">Status</p>
                    <p className="text-[11px] font-bold text-[#1D7E42] mt-1">
                      Active
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-[#ECECEF] px-2.5 py-2 text-[8.5px] font-medium text-[#4A4A52]">
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck className="h-3 w-3 text-[#0A0A0C]" /> Verified
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Lock className="h-2.5 w-2.5 text-[#0A0A0C]" /> Insured
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="w-full cursor-pointer rounded-xl bg-[#0A0A0C] py-2 text-[10px] font-semibold text-white"
                >
                  Open Trip
                </button>
              </div>
            </div>

            {/* Right-Upper Phone (exact sleek glossy bezel matching reference 00:01-00:02) */}
            <div
              ref={phoneRightRef}
              style={{
                transformStyle: "preserve-3d",
                boxShadow: "0 42px 92px -20px rgba(10,10,12,0.4), 0 0 0 1px rgba(255,255,255,0.1) inset",
              }}
              className="relative z-20 -mt-14 w-[206px] sm:w-[234px] md:w-[248px] overflow-hidden rounded-[38px] border-[6px] border-[#0E0E11] bg-white p-2.5 will-change-transform"
            >
              <div
                className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-300"
                style={{
                  background: `linear-gradient(125deg, transparent 28%, rgba(255,255,255,0.28) ${mouseTilt.glare}%, transparent 68%)`,
                }}
              />

              <div className="mx-auto mb-2.5 h-3.5 w-16 rounded-full bg-[#0E0E11]" />

              <div className="space-y-2.5 px-1.5 pb-1">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-medium text-[#7A7A82]">
                    Information
                  </span>
                  <span className="text-[9px] font-medium text-[#7A7A82]">
                    Notification
                  </span>
                </div>

                <div>
                  <p className="text-[11.5px] font-bold text-[#0A0A0C]">
                    {baleno.name}
                  </p>
                  <div className="mt-1.5 overflow-hidden rounded-2xl bg-[#F4F4F6]">
                    <img
                      src={baleno.image}
                      alt={baleno.name}
                      className="h-[92px] w-full object-cover"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-5 gap-2 items-stretch">
                  <div className="col-span-3 relative rounded-2xl bg-[#F2F3F5] p-2 orbital-dot-grid min-h-[82px]">
                    <div className="inline-flex items-center gap-1 rounded-full bg-white px-1.5 py-0.5 shadow-sm">
                      <MapPin className="h-2.5 w-2.5 text-[#0A0A0C]" />
                      <span className="text-[8px] font-semibold text-[#0A0A0C]">
                        Mumbai
                      </span>
                    </div>
                    <div className="absolute right-3 bottom-3 h-2.5 w-2.5 rounded-full bg-[#0A0A0C] ring-4 ring-black/15" />
                  </div>

                  <div className="col-span-2 flex flex-col justify-between rounded-2xl border border-[#ECECEF] bg-white p-2 text-center">
                    <p className="text-[8px] text-[#7A7A82]">Starting</p>
                    <p className="text-[12px] font-bold tabular-nums text-[#0A0A0C]">
                      {formatINR(baleno.pricePerDay)}
                    </p>
                    <p className="text-[7.5px] text-[#7A7A82]">per day</p>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#0A0A0C] p-3 text-white space-y-1.5">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[13px] font-bold">3 offers</span>
                    <span className="text-[8px] text-white/60">Self-drive</span>
                  </div>
                  <div className="h-px bg-white/10" />
                  <div className="flex items-baseline justify-between">
                    <span className="text-[13px] font-bold">10 cars</span>
                    <span className="text-[8px] text-white/60">Instant pickup</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Clean Editorial Block */}
        <div ref={copyRef} className="max-w-[460px] md:pl-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A2A2AA]">
            CONVENIENT INTERACTION
          </p>

          <h2 className="mt-3 text-[clamp(2.45rem,4.1vw,3.45rem)] font-bold leading-[1.06] tracking-[-0.038em] text-[#0A0A0C]">
            Modern App
          </h2>

          <p className="mt-5 text-[15.5px] leading-[1.68] text-[#4E4E56]">
            We developed a simple and functional booking experience. It is built
            in such a way as to simplify the problem of car selection and rental
            process. View the location, pricing, and complete information about
            each Indian vehicle in one click.
          </p>

          <button
            type="button"
            onClick={onOpenBooking}
            className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-[10px] bg-[#0A0A0C] px-6 py-3 text-[13px] font-semibold text-white transition-all hover:bg-[#1E1E22] hover:-translate-y-0.5"
          >
            <Smartphone className="h-3.5 w-3.5" strokeWidth={2.2} />
            <span>Book via App</span>
          </button>
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  FLEET_CATEGORIES,
  formatINR,
  RENTAL_CARS,
  type CarCategory,
  type RentalCar,
} from "@/data/cars";

gsap.registerPlugin(ScrollTrigger);

function Interactive3DCard({
  car,
  large = false,
}: {
  car: RentalCar;
  large?: boolean;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });

  const handleMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: -(py - 0.5) * 11,
      ry: (px - 0.5) * 13,
      gx: px * 100,
      gy: py * 100,
      hovered: true,
    });
  };

  return (
    <div className="fleet-card-reveal will-change-transform" style={{ perspective: 1100 }}>
      <Link
        href={`/cars/${car.slug}`}
        onMouseMove={handleMove}
        onMouseLeave={() =>
          setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false })
        }
        className="group block"
      >
        {/* 100% pure bright studio photograph with 3D glare tilt on hover */}
        <div
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(${
              tilt.hovered ? 12 : 0
            }px)`,
            transformStyle: "preserve-3d",
          }}
          className={`relative w-full overflow-hidden rounded-[18px] bg-[#ECECEF] transition-all duration-300 ease-out group-hover:shadow-[0_30px_60px_-20px_rgba(10,10,12,0.28)] ${
            large ? "aspect-[16/10]" : "aspect-[16/11]"
          }`}
        >
          <img
            src={car.image}
            alt={car.name}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
            loading="lazy"
          />

          {/* Interactive 3D showroom glare sheen following pointer */}
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: tilt.hovered ? 0.55 : 0,
              background: `radial-gradient(circle 220px at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.55), transparent 72%)`,
            }}
          />

          {/* Hover-only crisp pill */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-end p-3 opacity-0 transition-all duration-300 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0">
            <span className="inline-flex items-center gap-1 rounded-full bg-white/95 backdrop-blur-md px-3.5 py-1.5 text-[11px] font-semibold text-[#0A0A0C] shadow-lg">
              <span>View Details</span>
              <ArrowRight className="h-3 w-3" />
            </span>
          </div>
        </div>

        {/* Clean minimal metadata strictly below photo */}
        <div className="mt-2.5 flex items-baseline justify-between gap-2 px-0.5">
          <h3
            className={`font-semibold tracking-[-0.018em] text-[#0A0A0C] truncate group-hover:underline underline-offset-4 decoration-[#0A0A0C]/30 ${
              large ? "text-[15.5px]" : "text-[14px]"
            }`}
          >
            {car.shortName}
          </h3>
          <span
            className={`shrink-0 font-semibold tabular-nums text-[#0A0A0C] ${
              large ? "text-[14px]" : "text-[13px]"
            }`}
          >
            {formatINR(car.pricePerDay)}
            <span className="font-normal text-[#8E8E95]">/day</span>
          </span>
        </div>

        <p className="mt-0.5 px-0.5 text-[11.5px] text-[#8E8E95] truncate">
          {car.seats} Seats · {car.fuelType} · {car.transmission.split(" / ")[0]}
        </p>
      </Link>
    </div>
  );
}

export function FleetSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<CarCategory>("All");
  const [showCompare, setShowCompare] = useState(false);

  const filteredCars = useMemo(() => {
    if (selectedCategory === "All") return RENTAL_CARS;
    return RENTAL_CARS.filter((car) => car.categories.includes(selectedCategory));
  }, [selectedCategory]);

  const row1 = filteredCars.slice(0, 3);
  const row2 = filteredCars.slice(3, 7);
  const row3 = filteredCars.slice(7);

  // Scrubbed 3D staggered rise matching reference frames 00:03-00:05
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current.children,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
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

      const cards = sectionRef.current?.querySelectorAll(".fleet-card-reveal");
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 72, opacity: 0, rotateX: 12, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            scale: 1,
            duration: 0.78,
            stagger: { each: 0.06, from: "start" },
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 82%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [selectedCategory]);

  return (
    <section
      id="fleet"
      ref={sectionRef}
      className="relative bg-[#FFFFFF] py-20 md:py-26"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        {/* Centered Header Block */}
        <div ref={headerRef} className="mx-auto max-w-[620px] text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A2A2AA]">
            ONLY THE BEST CARS
          </p>
          <h2 className="mt-3 text-[clamp(2.45rem,4.4vw,3.65rem)] font-bold leading-[1.06] tracking-[-0.04em] text-[#0A0A0C]">
            Our Vehicle Fleet
          </h2>
          <p className="mt-4 text-[15px] leading-[1.6] text-[#4E4E56]">
            We provide our customers with the most incredible driving emotions.
            <br className="hidden sm:block" />
            That&apos;s why we keep only verified Indian cars in our fleet.
          </p>
        </div>

        {/* Animated Category Tabs */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-2">
          {FLEET_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`relative cursor-pointer rounded-[10px] px-5 py-2 text-[12.5px] font-medium transition-colors ${
                  active
                    ? "text-white"
                    : "bg-[#F7F7F8] text-[#2A2A2E] hover:bg-[#EFEFF2]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="fleetCategoryPill"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-[10px] bg-[#0A0A0C]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Staggered 3 + 4 + 3 Pure-Photo Pyramid Grid */}
        <div className="mt-11">
          <AnimatePresence mode="wait">
            <motion.div
              key={`cat-${selectedCategory}`}
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            >
              {selectedCategory === "All" ? (
                <div className="space-y-8">
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                    {row1.map((car) => (
                      <Interactive3DCard key={car.id} car={car} large />
                    ))}
                  </div>

                  <div className="mx-auto grid max-w-[1110px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {row2.map((car) => (
                      <Interactive3DCard key={car.id} car={car} />
                    ))}
                  </div>

                  <AnimatePresence>
                    {showCompare && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="mx-auto grid max-w-[1000px] grid-cols-1 gap-5 pt-2 md:grid-cols-3">
                          {row3.map((car) => (
                            <Interactive3DCard key={car.id} car={car} large />
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredCars.map((car) => (
                    <Interactive3DCard key={car.id} car={car} large />
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Show All Pill CTA */}
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => setShowCompare((prev) => !prev)}
            className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E4E4E8] bg-white px-7 py-2.5 text-[13px] font-medium text-[#0A0A0C] transition-all hover:border-[#0A0A0C] hover:bg-[#0A0A0C] hover:text-white"
          >
            <span>
              {showCompare
                ? "Hide Comparison"
                : `Show All (${RENTAL_CARS.length} models)`}
            </span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        <AnimatePresence>
          {showCompare && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-8 overflow-x-auto rounded-3xl border border-[#EAEAEA] bg-white shadow-[0_12px_40px_-20px_rgba(10,10,12,0.08)]">
                <table className="w-full min-w-[680px] text-left text-[13.5px]">
                  <thead className="border-b border-[#EFEFEF] bg-[#FAFAFB] text-[11px] uppercase tracking-[0.12em] text-[#7A7A82]">
                    <tr>
                      <th className="px-6 py-4 font-semibold">Vehicle</th>
                      <th className="px-5 py-4 font-semibold">Category</th>
                      <th className="px-5 py-4 font-semibold">Seats</th>
                      <th className="px-5 py-4 font-semibold">Fuel</th>
                      <th className="px-5 py-4 font-semibold">Transmission</th>
                      <th className="px-5 py-4 font-semibold text-right">
                        Starting Price
                      </th>
                      <th className="px-6 py-4" />
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F2F2F4]">
                    {RENTAL_CARS.map((car) => (
                      <tr
                        key={car.id}
                        className="transition-colors hover:bg-[#FAFAFB]"
                      >
                        <td className="px-6 py-3.5 font-semibold text-[#0A0A0C]">
                          {car.name}
                        </td>
                        <td className="px-5 py-3.5 text-[#68686F]">
                          {car.category}
                        </td>
                        <td className="px-5 py-3.5 text-[#68686F]">{car.seats}</td>
                        <td className="px-5 py-3.5 text-[#68686F]">
                          {car.fuelType}
                        </td>
                        <td className="px-5 py-3.5 text-[#68686F]">
                          {car.transmission}
                        </td>
                        <td className="px-5 py-3.5 text-right font-bold tabular-nums text-[#0A0A0C]">
                          {formatINR(car.pricePerDay)}/day
                        </td>
                        <td className="px-6 py-3.5 text-right">
                          <Link
                            href={`/cars/${car.slug}`}
                            className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#0A0A0C] hover:underline"
                          >
                            View
                            <ArrowRight className="h-3 w-3" />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

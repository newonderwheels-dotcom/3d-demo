"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Check,
  Fuel,
  Gauge,
  Settings2,
  ShieldCheck,
  Snowflake,
  Users,
} from "lucide-react";
import { formatINR, type RentalCar } from "@/data/cars";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { BookingModal } from "./BookingModal";

interface CarDetailClientProps {
  car: RentalCar;
  relatedCars: RentalCar[];
}

export function CarDetailClient({ car, relatedCars }: CarDetailClientProps) {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [activeView, setActiveView] = useState<"studio" | "profile">("studio");

  const hasProfileView = Boolean(car.heroImage);

  const specs = [
    { label: "Seating Capacity", value: `${car.seats} Seater`, icon: Users },
    { label: "Fuel Type", value: car.fuelType, icon: Fuel },
    { label: "Transmission", value: car.transmission, icon: Settings2 },
    { label: "Air Conditioning", value: car.airConditioning, icon: Snowflake },
    { label: "Luggage Capacity", value: car.luggageCapacity, icon: Briefcase },
    { label: "Mileage", value: car.mileage, icon: Gauge },
  ];

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 5, ry: x * 6 });
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF]">
      <Navbar minimalBack />

      <main className="pt-[100px] pb-20">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          {/* Breadcrumb */}
          <Link
            href="/#fleet"
            className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#68686F] transition-colors hover:text-[#0A0A0C]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Vehicle Fleet</span>
          </Link>

          {/* Main 2-column Vehicle Showcase */}
          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left: Large 3D-tilting Vehicle Stage */}
            <div className="lg:col-span-7">
              <div style={{ perspective: 1200 }}>
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55 }}
                  onMouseMove={handleMove}
                  onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
                  style={{
                    transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                    transformStyle: "preserve-3d",
                  }}
                  className={`relative overflow-hidden rounded-[28px] border border-[#EAEAEA] shadow-[0_26px_64px_-24px_rgba(10,10,12,0.16)] transition-transform duration-300 ease-out ${
                    activeView === "profile" ? "bg-white p-8" : "bg-[#F3F3F6]"
                  }`}
                >
                  <img
                    src={activeView === "profile" && car.heroImage ? car.heroImage : car.image}
                    alt={car.name}
                    className={`w-full aspect-[16/10] ${
                      activeView === "profile"
                        ? "object-contain mix-blend-multiply scale-110"
                        : "object-cover"
                    }`}
                  />
                  <div className="absolute left-5 top-5 flex items-center gap-2">
                    <span className="rounded-full bg-white/92 backdrop-blur-md px-3.5 py-1.5 text-[11.5px] font-semibold text-[#0A0A0C] shadow-sm">
                      {car.brand}
                    </span>
                    <span className="rounded-full bg-[#0A0A0C]/85 backdrop-blur-md px-3.5 py-1.5 text-[11.5px] font-semibold text-white">
                      {car.modelYear} Model
                    </span>
                  </div>
                </motion.div>
              </div>

              {/* View Selector Thumbnails */}
              <div className="mt-4 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveView("studio")}
                  className={`cursor-pointer overflow-hidden rounded-2xl border-2 transition-all ${
                    activeView === "studio"
                      ? "border-[#0A0A0C] shadow-md"
                      : "border-transparent opacity-65 hover:opacity-100"
                  }`}
                >
                  <img
                    src={car.image}
                    alt={`${car.name} studio angle`}
                    className="h-16 w-28 object-cover"
                  />
                </button>

                {hasProfileView && car.heroImage && (
                  <button
                    type="button"
                    onClick={() => setActiveView("profile")}
                    className={`cursor-pointer overflow-hidden rounded-2xl border-2 bg-white p-1 transition-all ${
                      activeView === "profile"
                        ? "border-[#0A0A0C] shadow-md"
                        : "border-[#EAEAEA] opacity-65 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={car.heroImage}
                      alt={`${car.name} side profile`}
                      className="h-14 w-28 object-contain mix-blend-multiply"
                    />
                  </button>
                )}
              </div>

              {/* Vehicle Description & Highlights */}
              <div className="mt-10 rounded-[26px] border border-[#EAEAEA] bg-white p-7">
                <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[#0A0A0C]">
                  About the {car.name}
                </h2>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#68686F]">
                  {car.description}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {car.highlights.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 text-[13.5px] text-[#2A2A2E]"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E9F5EC] text-[#1D7E42]">
                        <Check className="h-3 w-3" strokeWidth={2.5} />
                      </span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Pricing Card & Complete Specs Grid */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="lg:col-span-5 space-y-6 lg:sticky lg:top-[100px]"
            >
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#98989F]">
                  {car.category} · {car.variant}
                </p>
                <h1 className="mt-2 text-[clamp(2rem,3.4vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.036em] text-[#0A0A0C]">
                  {car.name}
                </h1>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#68686F]">
                  {car.tagline}
                </p>
              </div>

              {/* Price & CTA Card */}
              <div className="rounded-[26px] border border-[#EAEAEA] bg-[#FAFAFB] p-6">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-[12px] font-medium text-[#7A7A82]">
                      Starting rental price
                    </p>
                    <p className="mt-0.5 text-[34px] font-bold leading-none tabular-nums tracking-[-0.03em] text-[#0A0A0C]">
                      {formatINR(car.pricePerDay)}
                      <span className="text-[15px] font-medium text-[#7A7A82]">
                        /day
                      </span>
                    </p>
                  </div>
                  <span className="rounded-full bg-[#E9F5EC] px-3 py-1 text-[11px] font-semibold text-[#1D7E42]">
                    Available
                  </span>
                </div>

                <p className="mt-3 text-[12px] text-[#7A7A82]">
                  Optional chauffeur available at +{formatINR(car.chauffeurPerDay)}
                  /day. Demo pricing editable in{" "}
                  <code className="rounded bg-black/[0.05] px-1 py-0.5 text-[11px]">
                    src/data/cars.ts
                  </code>
                  .
                </p>

                <button
                  type="button"
                  onClick={() => setBookingOpen(true)}
                  className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0A0A0C] px-6 py-4 text-[14.5px] font-semibold text-white shadow-[0_14px_32px_rgba(10,10,12,0.18)] transition-all hover:bg-[#1E1E22] hover:-translate-y-0.5"
                >
                  <span>Book Enquiry</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <div className="mt-4 flex items-center justify-center gap-2 text-[12px] text-[#68686F]">
                  <ShieldCheck className="h-4 w-4 text-[#0A0A0C]" />
                  <span>Sanitized vehicle · Transparent pricing · Instant callback</span>
                </div>
              </div>

              {/* Specifications Grid */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {specs.map((spec) => {
                  const Icon = spec.icon;
                  return (
                    <div
                      key={spec.label}
                      className="rounded-2xl border border-[#EAEAEA] bg-white p-4"
                    >
                      <div className="flex items-center gap-2 text-[#7A7A82]">
                        <Icon className="h-4 w-4" strokeWidth={1.9} />
                        <span className="text-[11.5px] font-medium">
                          {spec.label}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[14px] font-bold text-[#0A0A0C]">
                        {spec.value}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-[#EAEAEA] bg-white px-5 py-3.5 text-[13px]">
                <span className="text-[#68686F]">Engine</span>
                <span className="font-semibold text-[#0A0A0C]">{car.engine}</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-[#EAEAEA] bg-white px-5 py-3.5 text-[13px]">
                <span className="text-[#68686F]">Exterior Color</span>
                <span className="font-semibold text-[#0A0A0C]">{car.color}</span>
              </div>
            </motion.div>
          </div>

          {/* Similar Vehicles Strip */}
          <section className="mt-20 border-t border-[#EFEFEF] pt-14">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#98989F]">
                  EXPLORE MORE
                </p>
                <h2 className="mt-2 text-[28px] font-bold tracking-[-0.03em] text-[#0A0A0C]">
                  Similar Vehicles
                </h2>
              </div>
              <Link
                href="/#fleet"
                className="text-[13.5px] font-semibold text-[#0A0A0C] hover:underline"
              >
                View all cars →
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedCars.map((item) => (
                <Link
                  key={item.id}
                  href={`/cars/${item.slug}`}
                  className="group relative overflow-hidden rounded-[22px] bg-[#F2F2F5] shadow-[0_14px_30px_-18px_rgba(10,10,12,0.16)]"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-white">
                    <div>
                      <p className="text-[10.5px] uppercase tracking-[0.1em] text-white/70">
                        {item.brand}
                      </p>
                      <p className="text-[18px] font-bold">{item.shortName}</p>
                    </div>
                    <span className="rounded-full bg-white px-3 py-1 text-[11.5px] font-bold text-[#0A0A0C] tabular-nums">
                      {formatINR(item.pricePerDay)}/day
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        initialCar={car}
      />
    </div>
  );
}

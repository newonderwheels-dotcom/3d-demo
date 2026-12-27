"use client";

import React, { useState } from "react";
import type { RentalCar } from "@/data/cars";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { ModernAppSection } from "./ModernAppSection";
import { FleetSection } from "./FleetSection";
import { FeaturesSection } from "./FeaturesSection";
import { CTASection } from "./CTASection";
import { Footer } from "./Footer";
import { BookingModal } from "./BookingModal";

export function HomeClient() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingCar, setBookingCar] = useState<RentalCar | undefined>(undefined);

  const openBooking = (car?: RentalCar) => {
    setBookingCar(car);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF]">
      <Navbar onOpenBooking={() => openBooking()} />

      <main>
        <HeroSection />
        <ModernAppSection onOpenBooking={() => openBooking()} />
        <FleetSection />
        <FeaturesSection />
        <CTASection onOpenBooking={() => openBooking()} />
      </main>

      <Footer />

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        initialCar={bookingCar}
      />
    </div>
  );
}

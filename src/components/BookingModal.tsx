"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, CheckCircle2, MapPin, User, X } from "lucide-react";
import {
  formatINR,
  PICKUP_CITIES,
  RENTAL_CARS,
  type RentalCar,
} from "@/data/cars";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCar?: RentalCar;
}

function addDaysISO(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().split("T")[0];
}

export function BookingModal({
  isOpen,
  onClose,
  initialCar,
}: BookingModalProps) {
  const [selectedCarId, setSelectedCarId] = useState<string | null>(null);
  const [city, setCity] = useState(PICKUP_CITIES[0]);
  const [pickupDate, setPickupDate] = useState(() => addDaysISO(1));
  const [returnDate, setReturnDate] = useState(() => addDaysISO(3));
  const [withChauffeur, setWithChauffeur] = useState(false);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const activeCarId = selectedCarId ?? initialCar?.id ?? RENTAL_CARS[0].id;

  const handleClose = () => {
    setSubmitted(false);
    setSelectedCarId(null);
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSubmitted(false);
        setSelectedCarId(null);
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const car = useMemo(
    () => RENTAL_CARS.find((c) => c.id === activeCarId) ?? RENTAL_CARS[0],
    [activeCarId]
  );

  const rentalDays = useMemo(() => {
    const start = new Date(pickupDate).getTime();
    const end = new Date(returnDate).getTime();
    if (Number.isNaN(start) || Number.isNaN(end) || end <= start) return 1;
    return Math.max(1, Math.ceil((end - start) / (1000 * 60 * 60 * 24)));
  }, [pickupDate, returnDate]);

  const estimatedTotal = useMemo(() => {
    const dailyRate =
      car.pricePerDay + (withChauffeur ? car.chauffeurPerDay : 0);
    return dailyRate * rentalDays;
  }, [car, withChauffeur, rentalDays]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Booking enquiry"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          />

          {/* Modal Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-[580px] max-h-[90vh] overflow-y-auto rounded-[28px] bg-white p-6 sm:p-8 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.4)]"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close booking enquiry"
              className="absolute right-5 top-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#F4F4F6] text-[#0A0A0C] transition-colors hover:bg-[#0A0A0C] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            {submitted ? (
              <div className="py-10 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E9F5EC] text-[#1D7E42]">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="mt-5 text-[24px] font-bold tracking-[-0.03em] text-[#0A0A0C]">
                  Enquiry Received
                </h3>
                <p className="mx-auto mt-2 max-w-[380px] text-[14px] leading-[1.6] text-[#68686F]">
                  Thank you, <strong className="text-[#0A0A0C]">{fullName}</strong>.
                  Our {city} desk has reserved a callback slot for your{" "}
                  <strong className="text-[#0A0A0C]">{car.name}</strong> ({rentalDays}{" "}
                  {rentalDays === 1 ? "day" : "days"}).
                </p>

                <div className="mx-auto mt-6 max-w-[340px] rounded-2xl bg-[#F7F7F9] p-4 text-left text-[13px]">
                  <div className="flex justify-between py-1">
                    <span className="text-[#68686F]">Trip Type</span>
                    <span className="font-semibold text-[#0A0A0C]">
                      {withChauffeur ? "With Chauffeur" : "Self-Drive"}
                    </span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-[#68686F]">Estimated Total</span>
                    <span className="font-bold tabular-nums text-[#0A0A0C]">
                      {formatINR(estimatedTotal)}
                    </span>
                  </div>
                  <p className="mt-2 border-t border-[#E6E6EB] pt-2 text-[11px] text-[#8E8E95]">
                    Demo estimate only — no payment has been charged.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-7 inline-flex cursor-pointer items-center justify-center rounded-xl bg-[#0A0A0C] px-8 py-3 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#1E1E22]"
                >
                  Done
                </button>
              </div>
            ) : (
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#98989F]">
                  BOOKING ENQUIRY
                </p>
                <h3 className="mt-1.5 text-[24px] font-bold tracking-[-0.03em] text-[#0A0A0C]">
                  Reserve Your Ride
                </h3>

                {/* Selected car mini-preview */}
                <div className="mt-5 flex items-center gap-4 rounded-2xl bg-[#F7F7F9] p-3">
                  <img
                    src={car.image}
                    alt={car.name}
                    className="h-16 w-24 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-medium text-[#7A7A82]">
                      {car.brand} · {car.seats} Seats · {car.fuelType}
                    </p>
                    <p className="truncate text-[15px] font-bold text-[#0A0A0C]">
                      {car.name}
                    </p>
                    <p className="text-[12.5px] font-semibold tabular-nums text-[#0A0A0C]">
                      {formatINR(car.pricePerDay)}/day
                    </p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  {/* Vehicle & City */}
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-[12px] font-semibold text-[#2A2A2E]">
                        Select Vehicle
                      </span>
                      <select
                        value={activeCarId}
                        onChange={(e) => setSelectedCarId(e.target.value)}
                        className="w-full rounded-xl border border-[#E5E5EA] bg-white px-3.5 py-2.5 text-[13.5px] text-[#0A0A0C] outline-none focus:border-[#0A0A0C]"
                      >
                        {RENTAL_CARS.map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.shortName} ({formatINR(item.pricePerDay)}/day)
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="block">
                      <span className="mb-1.5 flex items-center gap-1 text-[12px] font-semibold text-[#2A2A2E]">
                        <MapPin className="h-3.5 w-3.5 text-[#7A7A82]" />
                        Pickup City
                      </span>
                      <select
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full rounded-xl border border-[#E5E5EA] bg-white px-3.5 py-2.5 text-[13.5px] text-[#0A0A0C] outline-none focus:border-[#0A0A0C]"
                      >
                        {PICKUP_CITIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  {/* Dates */}
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 flex items-center gap-1 text-[12px] font-semibold text-[#2A2A2E]">
                        <Calendar className="h-3.5 w-3.5 text-[#7A7A82]" />
                        Pickup Date
                      </span>
                      <input
                        type="date"
                        value={pickupDate}
                        onChange={(e) => setPickupDate(e.target.value)}
                        required
                        className="w-full rounded-xl border border-[#E5E5EA] bg-white px-3.5 py-2.5 text-[13.5px] text-[#0A0A0C] outline-none focus:border-[#0A0A0C]"
                      />
                    </label>

                    <label className="block">
                      <span className="mb-1.5 flex items-center gap-1 text-[12px] font-semibold text-[#2A2A2E]">
                        <Calendar className="h-3.5 w-3.5 text-[#7A7A82]" />
                        Return Date
                      </span>
                      <input
                        type="date"
                        value={returnDate}
                        min={pickupDate}
                        onChange={(e) => setReturnDate(e.target.value)}
                        required
                        className="w-full rounded-xl border border-[#E5E5EA] bg-white px-3.5 py-2.5 text-[13.5px] text-[#0A0A0C] outline-none focus:border-[#0A0A0C]"
                      />
                    </label>
                  </div>

                  {/* Drive mode toggle */}
                  <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#F4F4F6] p-1">
                    <button
                      type="button"
                      onClick={() => setWithChauffeur(false)}
                      className={`cursor-pointer rounded-lg py-2 text-[12.5px] font-semibold transition-all ${
                        !withChauffeur
                          ? "bg-white text-[#0A0A0C] shadow-sm"
                          : "text-[#68686F] hover:text-[#0A0A0C]"
                      }`}
                    >
                      Self-Drive
                    </button>
                    <button
                      type="button"
                      onClick={() => setWithChauffeur(true)}
                      className={`cursor-pointer rounded-lg py-2 text-[12.5px] font-semibold transition-all ${
                        withChauffeur
                          ? "bg-white text-[#0A0A0C] shadow-sm"
                          : "text-[#68686F] hover:text-[#0A0A0C]"
                      }`}
                    >
                      With Chauffeur (+{formatINR(car.chauffeurPerDay)}/day)
                    </button>
                  </div>

                  {/* Contact fields */}
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 flex items-center gap-1 text-[12px] font-semibold text-[#2A2A2E]">
                        <User className="h-3.5 w-3.5 text-[#7A7A82]" />
                        Full Name *
                      </span>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Aarav Sharma"
                        required
                        className="w-full rounded-xl border border-[#E5E5EA] bg-white px-3.5 py-2.5 text-[13.5px] text-[#0A0A0C] placeholder:text-[#A0A0A8] outline-none focus:border-[#0A0A0C]"
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-[12px] font-semibold text-[#2A2A2E]">
                        Phone Number *
                      </span>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        required
                        className="w-full rounded-xl border border-[#E5E5EA] bg-white px-3.5 py-2.5 text-[13.5px] text-[#0A0A0C] placeholder:text-[#A0A0A8] outline-none focus:border-[#0A0A0C]"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="mb-1.5 block text-[12px] font-semibold text-[#2A2A2E]">
                      Email Address (Optional)
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="aarav@example.in"
                      className="w-full rounded-xl border border-[#E5E5EA] bg-white px-3.5 py-2.5 text-[13.5px] text-[#0A0A0C] placeholder:text-[#A0A0A8] outline-none focus:border-[#0A0A0C]"
                    />
                  </label>

                  {/* Live Estimate Summary */}
                  <div className="flex items-center justify-between rounded-2xl bg-[#0A0A0C] px-5 py-4 text-white">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.12em] text-white/60">
                        Estimated ({rentalDays} {rentalDays === 1 ? "day" : "days"})
                      </p>
                      <p className="text-[22px] font-bold tabular-nums leading-tight">
                        {formatINR(estimatedTotal)}
                      </p>
                    </div>
                    <button
                      type="submit"
                      className="cursor-pointer rounded-xl bg-white px-5 py-2.5 text-[13px] font-bold text-[#0A0A0C] transition-colors hover:bg-[#EFEFF2]"
                    >
                      Send Enquiry
                    </button>
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

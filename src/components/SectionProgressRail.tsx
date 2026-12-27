"use client";

import React, { useEffect, useState } from "react";

const SECTIONS = [
  { id: "hero", label: "Hero" },
  { id: "app", label: "App" },
  { id: "fleet", label: "Fleet" },
  { id: "features", label: "Features" },
  { id: "footer", label: "Book" },
];

export function SectionProgressRail() {
  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0.01 }
    );

    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleJump = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      aria-label="Section progress"
      className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 md:flex"
    >
      {SECTIONS.map((s) => {
        const active = activeId === s.id;
        return (
          <button
            key={s.id}
            type="button"
            onClick={() => handleJump(s.id)}
            title={s.label}
            aria-label={`Jump to ${s.label}`}
            className="group relative flex h-4 w-4 cursor-pointer items-center justify-center"
          >
            <span
              className={`block rounded-full transition-all duration-300 ${
                active
                  ? "h-2.5 w-2.5 bg-[#0A0A0C] ring-4 ring-black/[0.08]"
                  : "h-1.5 w-1.5 bg-[#C8C8CE] group-hover:bg-[#0A0A0C]"
              }`}
            />
            <span className="pointer-events-none absolute right-6 whitespace-nowrap rounded-md bg-[#0A0A0C] px-2 py-0.5 text-[10px] font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">
              {s.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}

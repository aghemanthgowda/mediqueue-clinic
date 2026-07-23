"use client";

import { useEffect, useState } from "react";
import { CalendarPlus } from "lucide-react";
import { Logo } from "@/components/Logo";
import { useBooking } from "@/components/BookingProvider";

const LINKS = [
  { href: "#doctors", label: "Doctors" },
  { href: "#queue", label: "Live Queue" },
  { href: "#how", label: "How it works" },
];

export function Navbar() {
  const { openBooking } = useBooking();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={[
        "sticky top-0 z-40 border-b transition-colors duration-300",
        scrolled
          ? "border-line bg-base/80 backdrop-blur-xl"
          : "border-transparent bg-transparent",
      ].join(" ")}
    >
      <nav className="container-page flex h-16 items-center justify-between">
        <a href="#top" aria-label="MediQueue home">
          <Logo />
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-white/60 transition hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </div>

        <button
          onClick={() => openBooking(null)}
          className="inline-flex items-center gap-2 rounded-xl bg-accent px-3.5 py-2 text-sm font-semibold text-black shadow-glow transition hover:bg-accent-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-base"
        >
          <CalendarPlus className="h-4 w-4" />
          <span className="hidden sm:inline">Book appointment</span>
          <span className="sm:hidden">Book</span>
        </button>
      </nav>
    </header>
  );
}

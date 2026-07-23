"use client";

import { ArrowRight } from "lucide-react";
import { useBooking } from "@/components/BookingProvider";

export function CtaBand() {
  const { openBooking } = useBooking();

  return (
    <section className="container-page py-8 sm:py-12">
      <div className="relative overflow-hidden rounded-3xl border border-accent/25 bg-gradient-to-br from-panel to-elevated p-8 text-center shadow-glow sm:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-16 top-0 h-48 w-48 rounded-full bg-accent/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 bottom-0 h-48 w-48 rounded-full bg-accent/10 blur-3xl"
        />
        <h2 className="relative font-display text-2xl font-bold text-white sm:text-3xl">
          Ready to skip the wait?
        </h2>
        <p className="relative mx-auto mt-2 max-w-md text-white/55">
          Book your appointment now and get your live queue token in seconds.
        </p>
        <button
          onClick={() => openBooking(null)}
          className="group relative mt-6 inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 font-semibold text-black transition hover:bg-accent-soft"
        >
          Book appointment
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>
    </section>
  );
}

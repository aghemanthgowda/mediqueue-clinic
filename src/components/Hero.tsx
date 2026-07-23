"use client";

import { Activity, ArrowRight, ShieldCheck } from "lucide-react";
import { STATS } from "@/lib/data";
import { useBooking } from "@/components/BookingProvider";

export function Hero() {
  const { openBooking } = useBooking();

  return (
    <section id="top" className="relative overflow-hidden">
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />
        <div className="absolute right-0 top-24 h-[300px] w-[300px] rounded-full bg-accent/5 blur-[100px]" />
      </div>

      <div className="container-page relative pb-16 pt-14 sm:pb-20 sm:pt-20">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex animate-fade-in items-center gap-2 rounded-full border border-line bg-panel px-3.5 py-1.5 text-xs font-medium text-white/70">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Live queue · Avg wait just 12 minutes today
          </div>

          <h1 className="animate-fade-in font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl">
            Skip the waiting room.
            <br />
            <span className="text-gradient">Book, track & get seen.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl animate-fade-in text-base text-white/55 sm:text-lg">
            MediQueue Clinic lets you reserve a doctor in seconds, receive a
            live queue token, and watch your position update in real time — no
            more guessing when it&apos;s your turn.
          </p>

          <div className="mt-8 flex animate-fade-in flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              onClick={() => openBooking(null)}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 font-semibold text-black shadow-glow transition hover:bg-accent-soft sm:w-auto"
            >
              Book appointment
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
            <a
              href="#queue"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-line bg-panel px-5 py-3 font-semibold text-white/80 transition hover:border-accent/40 hover:text-white sm:w-auto"
            >
              <Activity className="h-4 w-4 text-accent" />
              View live queue
            </a>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-white/40">
            <ShieldCheck className="h-4 w-4 text-accent/70" />
            HIPAA-conscious design · Your data stays on your device in this demo
          </div>
        </div>

        {/* Stats */}
        <div className="mt-14 grid grid-cols-2 gap-3 sm:mt-16 sm:grid-cols-4 sm:gap-4">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="card animate-fade-in p-5 text-center sm:p-6"
            >
              <div className="font-display text-2xl font-bold text-white sm:text-3xl">
                {s.value}
              </div>
              <div className="mt-1 text-xs font-medium uppercase tracking-wide text-white/45 sm:text-sm">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useMemo, useState } from "react";
import { CalendarClock, Star } from "lucide-react";
import {
  DOCTORS,
  SPECIALTIES,
  initials,
  type Doctor,
  type Specialty,
} from "@/lib/data";
import { useBooking } from "@/components/BookingProvider";

type Filter = "All" | Specialty;

export function Doctors() {
  const { openBooking } = useBooking();
  const [filter, setFilter] = useState<Filter>("All");

  const chips: Filter[] = useMemo(() => ["All", ...SPECIALTIES], []);

  const visible = useMemo(
    () =>
      filter === "All"
        ? DOCTORS
        : DOCTORS.filter((d) => d.specialty === filter),
    [filter]
  );

  return (
    <section id="doctors" className="container-page scroll-mt-20 py-16 sm:py-20">
      <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Meet our specialists
          </h2>
          <p className="mt-2 max-w-lg text-white/55">
            Filter by specialty and book with the doctor that fits your needs.
          </p>
        </div>
      </div>

      {/* Filter chips */}
      <div className="mb-8 flex flex-wrap gap-2">
        {chips.map((c) => {
          const active = filter === c;
          return (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={[
                "rounded-full border px-4 py-1.5 text-sm font-medium transition",
                active
                  ? "border-accent bg-accent/15 text-accent-soft shadow-glow"
                  : "border-line bg-panel text-white/60 hover:border-accent/40 hover:text-white",
              ].join(" ")}
              aria-pressed={active}
            >
              {c}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((d) => (
          <DoctorCard key={d.id} doctor={d} onBook={() => openBooking(d)} />
        ))}
      </div>

      {visible.length === 0 && (
        <p className="py-10 text-center text-white/40">
          No doctors in this specialty right now.
        </p>
      )}
    </section>
  );
}

function DoctorCard({
  doctor,
  onBook,
}: {
  doctor: Doctor;
  onBook: () => void;
}) {
  return (
    <div className="card group flex flex-col p-5 transition hover:border-accent/30 hover:shadow-glow">
      <div className="flex items-center gap-4">
        <div
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl font-display text-lg font-bold text-white"
          style={{
            backgroundImage: `linear-gradient(135deg, ${doctor.accentFrom}, ${doctor.accentTo})`,
          }}
          aria-hidden="true"
        >
          {initials(doctor.name)}
        </div>
        <div className="min-w-0">
          <h3 className="truncate font-semibold text-white">{doctor.name}</h3>
          <p className="text-sm text-accent-soft">{doctor.specialty}</p>
          <div className="mt-1 flex items-center gap-1 text-xs text-white/50">
            <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
            <span className="font-medium text-white/80">{doctor.rating}</span>
            <span>· {doctor.reviews} reviews</span>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 rounded-lg border border-line bg-elevated px-3 py-2 text-sm text-white/70">
        <CalendarClock className="h-4 w-4 text-accent" />
        <span className="text-white/45">Next available</span>
        <span className="ml-auto font-medium text-white">
          {doctor.nextAvailable}
        </span>
      </div>

      <button
        onClick={onBook}
        className="mt-4 w-full rounded-xl border border-accent/30 bg-accent/10 px-4 py-2.5 text-sm font-semibold text-accent-soft transition hover:bg-accent hover:text-black"
      >
        Book with {doctor.name}
      </button>
    </div>
  );
}

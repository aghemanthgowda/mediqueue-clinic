import { CalendarCheck, Hash, ListChecks, Stethoscope } from "lucide-react";

const STEPS = [
  {
    icon: CalendarCheck,
    title: "Book",
    desc: "Pick a doctor, date and time slot in under a minute — no calls, no forms to print.",
  },
  {
    icon: Hash,
    title: "Get token",
    desc: "Receive a unique queue token the moment your appointment is confirmed.",
  },
  {
    icon: ListChecks,
    title: "Track queue",
    desc: "Watch your position update live so you know exactly when to arrive.",
  },
  {
    icon: Stethoscope,
    title: "Get seen",
    desc: "Walk in right on time and get straight to your consultation.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-20 py-16 sm:py-20">
      <div className="container-page">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            How it works
          </h2>
          <p className="mt-3 text-white/55">
            From booking to consultation in four simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={s.title} className="card relative p-6">
                <span className="absolute right-5 top-5 font-display text-4xl font-bold text-white/[0.06]">
                  {i + 1}
                </span>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 ring-1 ring-accent/25">
                  <Icon className="h-5 w-5 text-accent" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-white">
                  {s.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/55">
                  {s.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

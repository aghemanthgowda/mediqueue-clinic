"use client";

import { useMemo, useState } from "react";
import { BellRing, Check, Clock, RotateCcw, Users } from "lucide-react";
import { INITIAL_QUEUE, initials, type QueuePatient } from "@/lib/data";

const STATUS_STYLES: Record<
  QueuePatient["status"],
  { dot: string; text: string; label: string }
> = {
  "In Consultation": {
    dot: "bg-accent",
    text: "text-accent-soft",
    label: "In Consultation",
  },
  Waiting: { dot: "bg-yellow-400", text: "text-yellow-300", label: "Waiting" },
  Done: { dot: "bg-white/30", text: "text-white/40", label: "Done" },
};

export function LiveQueue() {
  const [queue, setQueue] = useState<QueuePatient[]>(INITIAL_QUEUE);

  const nowServing = useMemo(
    () => queue.find((p) => p.status === "In Consultation") ?? null,
    [queue]
  );

  const waitingCount = useMemo(
    () => queue.filter((p) => p.status === "Waiting").length,
    [queue]
  );

  const allDone = waitingCount === 0 && !nowServing;

  function callNext() {
    setQueue((prev) => {
      const next = prev.map((p) => ({ ...p }));
      // Mark current in-consultation as done.
      const currentIdx = next.findIndex((p) => p.status === "In Consultation");
      if (currentIdx !== -1) next[currentIdx].status = "Done";
      // Promote the first waiting patient.
      const nextWaiting = next.findIndex((p) => p.status === "Waiting");
      if (nextWaiting !== -1) {
        next[nextWaiting].status = "In Consultation";
        next[nextWaiting].estWait = 0;
      }
      // Recompute estimated waits for those still waiting.
      let step = 0;
      for (const p of next) {
        if (p.status === "Waiting") {
          step += 1;
          p.estWait = step * 8;
        }
      }
      return next;
    });
  }

  function reset() {
    setQueue(INITIAL_QUEUE.map((p) => ({ ...p })));
  }

  return (
    <section id="queue" className="scroll-mt-20 py-16 sm:py-20">
      <div className="container-page">
        <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3 py-1 text-xs font-medium text-white/70">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              Updating live
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Live queue board
            </h2>
            <p className="mt-2 max-w-lg text-white/55">
              Track who&apos;s being seen and where you stand. Advance the queue
              to see it in action.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={callNext}
              disabled={waitingCount === 0}
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-accent-soft disabled:cursor-not-allowed disabled:opacity-40"
            >
              <BellRing className="h-4 w-4" />
              Call next patient
            </button>
            <button
              onClick={reset}
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-panel px-3 py-2.5 text-sm font-semibold text-white/70 transition hover:border-accent/40 hover:text-white"
              aria-label="Reset queue"
            >
              <RotateCcw className="h-4 w-4" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {/* Now serving */}
          <div className="card relative overflow-hidden p-6 lg:col-span-1">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-accent/10 blur-2xl"
            />
            <p className="text-xs font-medium uppercase tracking-widest text-white/45">
              Now serving
            </p>
            {nowServing ? (
              <div className="mt-4">
                <div className="flex items-center gap-4">
                  <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/15 ring-1 ring-accent/30">
                    <span className="font-display text-xl font-bold text-accent-soft">
                      {initials(nowServing.name)}
                    </span>
                    <span className="absolute inset-0 rounded-2xl ring-2 ring-accent/40 animate-pulse-ring" />
                  </div>
                  <div>
                    <p className="font-display text-3xl font-bold text-white">
                      #{nowServing.token}
                    </p>
                    <p className="text-sm text-white/60">{nowServing.name}</p>
                  </div>
                </div>
                <div className="mt-4 rounded-lg border border-line bg-elevated px-3 py-2 text-sm">
                  <span className="text-white/45">With </span>
                  <span className="font-medium text-white">
                    {nowServing.doctor}
                  </span>
                </div>
              </div>
            ) : (
              <div className="mt-6 flex flex-col items-center justify-center py-8 text-center">
                <Check className="h-10 w-10 text-accent" />
                <p className="mt-3 font-medium text-white">Queue cleared</p>
                <p className="text-sm text-white/45">
                  All patients have been seen.
                </p>
              </div>
            )}

            <div className="mt-5 grid grid-cols-2 gap-3">
              <Stat
                icon={<Users className="h-4 w-4 text-accent" />}
                value={String(waitingCount)}
                label="Waiting"
              />
              <Stat
                icon={<Clock className="h-4 w-4 text-accent" />}
                value={`${waitingCount * 8} min`}
                label="Est. clear"
              />
            </div>
          </div>

          {/* Waiting list */}
          <div className="card overflow-hidden lg:col-span-2">
            <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
              <p className="text-sm font-semibold text-white">
                Patient queue
              </p>
              <p className="text-xs text-white/40">{queue.length} total</p>
            </div>
            <ul className="divide-y divide-line">
              {queue.map((p) => {
                const s = STATUS_STYLES[p.status];
                return (
                  <li
                    key={p.token}
                    className={[
                      "flex items-center gap-3 px-5 py-3.5 transition",
                      p.status === "In Consultation" ? "bg-accent/[0.04]" : "",
                      p.status === "Done" ? "opacity-55" : "",
                    ].join(" ")}
                  >
                    <span className="w-12 shrink-0 font-display text-sm font-bold text-white/70">
                      #{p.token}
                    </span>
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-elevated text-xs font-bold text-white/70 ring-1 ring-line"
                      aria-hidden="true"
                    >
                      {initials(p.name)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-white">
                        {p.name}
                      </p>
                      <p className="truncate text-xs text-white/45">
                        {p.doctor}
                      </p>
                    </div>
                    <div className="hidden text-right sm:block">
                      <p className="text-xs text-white/45">
                        {p.status === "Waiting"
                          ? `~${p.estWait} min`
                          : p.status === "In Consultation"
                            ? "Now"
                            : "Seen"}
                      </p>
                    </div>
                    <span
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line bg-elevated px-2.5 py-1 text-xs font-medium ${s.text}`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
                      {s.label}
                    </span>
                  </li>
                );
              })}
            </ul>
            {allDone && (
              <div className="border-t border-line px-5 py-4 text-center text-sm text-white/45">
                Queue complete —{" "}
                <button
                  onClick={reset}
                  className="font-medium text-accent-soft hover:underline"
                >
                  reset the demo
                </button>
                .
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
}) {
  return (
    <div className="rounded-lg border border-line bg-elevated px-3 py-2.5">
      <div className="flex items-center gap-1.5">
        {icon}
        <span className="font-display text-lg font-bold text-white">
          {value}
        </span>
      </div>
      <p className="mt-0.5 text-xs text-white/45">{label}</p>
    </div>
  );
}

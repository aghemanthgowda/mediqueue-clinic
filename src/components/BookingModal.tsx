"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Clock,
  Phone,
  Stethoscope,
  User,
  X,
} from "lucide-react";
import { DOCTORS, TIME_SLOTS, type Doctor } from "@/lib/data";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedDoctor?: Doctor | null;
}

interface FormState {
  name: string;
  phone: string;
  doctorId: string;
  date: string;
  slot: string;
  reason: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  doctorId?: string;
  date?: string;
  slot?: string;
}

const EMPTY_FORM: FormState = {
  name: "",
  phone: "",
  doctorId: "",
  date: "",
  slot: "",
  reason: "",
};

function makeToken(): string {
  // Deterministic-per-submit token derived from current time only at
  // click-time (not during render) — safe for hydration.
  const now = new Date();
  const seq = (now.getHours() * 60 + now.getMinutes()) % 900;
  return `MQ-${200 + seq}`;
}

export function BookingModal({
  isOpen,
  onClose,
  preselectedDoctor,
}: BookingModalProps) {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmed, setConfirmed] = useState(false);
  const [token, setToken] = useState("");
  const firstFieldRef = useRef<HTMLInputElement>(null);

  // Sync preselected doctor + reset when the modal opens.
  useEffect(() => {
    if (isOpen) {
      setForm({
        ...EMPTY_FORM,
        doctorId: preselectedDoctor?.id ?? "",
      });
      setErrors({});
      setConfirmed(false);
      setToken("");
      const t = setTimeout(() => firstFieldRef.current?.focus(), 60);
      return () => clearTimeout(t);
    }
  }, [isOpen, preselectedDoctor]);

  // ESC to close + lock body scroll.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  const selectedDoctor = useMemo(
    () => DOCTORS.find((d) => d.id === form.doctorId) ?? null,
    [form.doctorId]
  );

  const todayISO = useMemo(() => {
    // Computed on the client only; the input has no default value so this
    // never causes a hydration mismatch.
    const d = new Date();
    return d.toISOString().slice(0, 10);
  }, []);

  if (!isOpen) return null;

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function validate(): boolean {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = "Please enter the patient's name.";
    if (!form.phone.trim()) next.phone = "A contact number is required.";
    else if (form.phone.replace(/\D/g, "").length < 7)
      next.phone = "Enter a valid phone number.";
    if (!form.doctorId) next.doctorId = "Choose a doctor.";
    if (!form.date) next.date = "Pick a date.";
    if (!form.slot) next.slot = "Select a time slot.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setToken(makeToken());
    setConfirmed(true);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-title"
    >
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div className="relative z-10 max-h-[92vh] w-full max-w-lg animate-scale-in overflow-y-auto rounded-t-3xl border border-line bg-panel shadow-soft sm:rounded-3xl">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-20 rounded-full p-2 text-white/60 transition hover:bg-white/5 hover:text-white"
          aria-label="Close booking dialog"
        >
          <X className="h-5 w-5" />
        </button>

        {confirmed ? (
          <ConfirmationView
            token={token}
            doctorName={selectedDoctor?.name ?? ""}
            date={form.date}
            slot={form.slot}
            patient={form.name}
            onClose={onClose}
          />
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8" noValidate>
            <div className="mb-6 pr-8">
              <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent-soft ring-1 ring-accent/20">
                <CalendarDays className="h-3.5 w-3.5" />
                Book appointment
              </div>
              <h2
                id="booking-title"
                className="font-display text-2xl font-semibold text-white"
              >
                Reserve your visit
              </h2>
              <p className="mt-1 text-sm text-white/50">
                Fill in the details below and get your queue token instantly.
              </p>
            </div>

            <div className="space-y-5">
              {/* Name */}
              <Field
                label="Patient name"
                error={errors.name}
                icon={<User className="h-4 w-4" />}
              >
                <input
                  ref={firstFieldRef}
                  type="text"
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  placeholder="e.g. Jordan Rivera"
                  className={inputClass(!!errors.name)}
                />
              </Field>

              {/* Phone */}
              <Field
                label="Phone number"
                error={errors.phone}
                icon={<Phone className="h-4 w-4" />}
              >
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  placeholder="e.g. +1 555 012 3456"
                  className={inputClass(!!errors.phone)}
                />
              </Field>

              {/* Doctor */}
              <Field
                label="Doctor"
                error={errors.doctorId}
                icon={<Stethoscope className="h-4 w-4" />}
              >
                <select
                  value={form.doctorId}
                  onChange={(e) => update("doctorId", e.target.value)}
                  className={`${inputClass(!!errors.doctorId)} appearance-none`}
                >
                  <option value="" disabled>
                    Select a doctor
                  </option>
                  {DOCTORS.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} — {d.specialty}
                    </option>
                  ))}
                </select>
              </Field>

              {/* Date */}
              <Field
                label="Preferred date"
                error={errors.date}
                icon={<CalendarDays className="h-4 w-4" />}
              >
                <input
                  type="date"
                  min={todayISO}
                  value={form.date}
                  onChange={(e) => update("date", e.target.value)}
                  className={`${inputClass(!!errors.date)} [color-scheme:dark]`}
                />
              </Field>

              {/* Time slots */}
              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-medium text-white/80">
                  <Clock className="h-4 w-4 text-accent-soft" />
                  Time slot
                </label>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {TIME_SLOTS.map((s) => {
                    const active = form.slot === s.label;
                    return (
                      <button
                        key={s.label}
                        type="button"
                        disabled={!s.available}
                        onClick={() => update("slot", s.label)}
                        className={[
                          "rounded-lg border px-2 py-2 text-xs font-medium transition",
                          !s.available
                            ? "cursor-not-allowed border-line/60 bg-elevated/40 text-white/25 line-through"
                            : active
                              ? "border-accent bg-accent/15 text-accent-soft shadow-glow"
                              : "border-line bg-elevated text-white/70 hover:border-accent/40 hover:text-white",
                        ].join(" ")}
                      >
                        {s.label}
                      </button>
                    );
                  })}
                </div>
                {errors.slot && <ErrorText>{errors.slot}</ErrorText>}
              </div>

              {/* Reason */}
              <Field
                label="Reason for visit (optional)"
                icon={<ClipboardList className="h-4 w-4" />}
              >
                <textarea
                  value={form.reason}
                  onChange={(e) => update("reason", e.target.value)}
                  rows={3}
                  placeholder="Briefly describe your symptoms or concern…"
                  className={`${inputClass(false)} resize-none`}
                />
              </Field>
            </div>

            <button
              type="submit"
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 font-semibold text-black transition hover:bg-accent-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-panel"
            >
              Confirm appointment
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

function ConfirmationView({
  token,
  doctorName,
  date,
  slot,
  patient,
  onClose,
}: {
  token: string;
  doctorName: string;
  date: string;
  slot: string;
  patient: string;
  onClose: () => void;
}) {
  return (
    <div className="p-6 text-center sm:p-10">
      <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-accent/15 ring-1 ring-accent/30">
        <CheckCircle2 className="h-9 w-9 text-accent" />
      </div>
      <h2 className="font-display text-2xl font-semibold text-white">
        Appointment confirmed
      </h2>
      <p className="mx-auto mt-2 max-w-sm text-sm text-white/50">
        Thanks{patient ? `, ${patient.split(" ")[0]}` : ""}. Your slot is
        reserved and your queue token has been generated.
      </p>

      <div className="my-6 rounded-2xl border border-accent/25 bg-accent/5 p-5">
        <p className="text-xs uppercase tracking-widest text-accent-soft">
          Your token
        </p>
        <p className="mt-1 font-display text-4xl font-bold text-white">
          {token}
        </p>
      </div>

      <dl className="mx-auto max-w-sm space-y-2 text-left text-sm">
        <Row label="Doctor" value={doctorName} />
        <Row label="Date" value={date} />
        <Row label="Time" value={slot} />
        <Row label="Status" value="Checked in · Waiting" />
      </dl>

      <button
        onClick={onClose}
        className="mt-7 w-full rounded-xl bg-accent px-4 py-3 font-semibold text-black transition hover:bg-accent-soft"
      >
        Done
      </button>
      <p className="mt-3 text-xs text-white/35">
        Track your position anytime in the Live Queue board.
      </p>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-line bg-elevated px-3 py-2">
      <dt className="text-white/50">{label}</dt>
      <dd className="font-medium text-white">{value || "—"}</dd>
    </div>
  );
}

function Field({
  label,
  error,
  icon,
  children,
}: {
  label: string;
  error?: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-2 flex items-center gap-2 text-sm font-medium text-white/80">
        {icon && <span className="text-accent-soft">{icon}</span>}
        {label}
      </label>
      {children}
      {error && <ErrorText>{error}</ErrorText>}
    </div>
  );
}

function ErrorText({ children }: { children: React.ReactNode }) {
  return <p className="mt-1.5 text-xs font-medium text-red-400">{children}</p>;
}

function inputClass(hasError: boolean): string {
  return [
    "w-full rounded-xl border bg-elevated px-3.5 py-2.5 text-sm text-white placeholder:text-white/30",
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/50",
    hasError ? "border-red-500/60" : "border-line",
  ].join(" ");
}

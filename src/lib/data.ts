export type Specialty =
  | "General"
  | "Cardiology"
  | "Pediatrics"
  | "Dermatology"
  | "Orthopedics"
  | "Neurology";

export interface Doctor {
  id: string;
  name: string;
  specialty: Specialty;
  rating: number;
  reviews: number;
  nextAvailable: string;
  accentFrom: string;
  accentTo: string;
}

export type QueueStatus = "Waiting" | "In Consultation" | "Done";

export interface QueuePatient {
  token: number;
  name: string;
  doctor: string;
  status: QueueStatus;
  estWait: number; // minutes
}

export const SPECIALTIES: Specialty[] = [
  "General",
  "Cardiology",
  "Pediatrics",
  "Dermatology",
  "Orthopedics",
  "Neurology",
];

export const DOCTORS: Doctor[] = [
  {
    id: "d1",
    name: "Dr. Aisha Rahman",
    specialty: "Cardiology",
    rating: 4.9,
    reviews: 312,
    nextAvailable: "Today · 2:30 PM",
    accentFrom: "#10B981",
    accentTo: "#059669",
  },
  {
    id: "d2",
    name: "Dr. Marcus Lee",
    specialty: "General",
    rating: 4.8,
    reviews: 528,
    nextAvailable: "Today · 11:15 AM",
    accentFrom: "#38BDF8",
    accentTo: "#0EA5E9",
  },
  {
    id: "d3",
    name: "Dr. Sofia Alvarez",
    specialty: "Pediatrics",
    rating: 5.0,
    reviews: 274,
    nextAvailable: "Tomorrow · 9:00 AM",
    accentFrom: "#F472B6",
    accentTo: "#DB2777",
  },
  {
    id: "d4",
    name: "Dr. Ethan Cole",
    specialty: "Dermatology",
    rating: 4.7,
    reviews: 189,
    nextAvailable: "Today · 4:45 PM",
    accentFrom: "#FBBF24",
    accentTo: "#D97706",
  },
  {
    id: "d5",
    name: "Dr. Priya Nair",
    specialty: "Neurology",
    rating: 4.9,
    reviews: 231,
    nextAvailable: "Tomorrow · 1:30 PM",
    accentFrom: "#A78BFA",
    accentTo: "#7C3AED",
  },
  {
    id: "d6",
    name: "Dr. James Okoro",
    specialty: "Orthopedics",
    rating: 4.8,
    reviews: 356,
    nextAvailable: "Today · 3:15 PM",
    accentFrom: "#F87171",
    accentTo: "#DC2626",
  },
];

export const TIME_SLOTS: { label: string; available: boolean }[] = [
  { label: "09:00 AM", available: true },
  { label: "09:30 AM", available: false },
  { label: "10:00 AM", available: true },
  { label: "10:30 AM", available: true },
  { label: "11:00 AM", available: false },
  { label: "11:30 AM", available: true },
  { label: "02:00 PM", available: true },
  { label: "02:30 PM", available: true },
  { label: "03:00 PM", available: false },
  { label: "03:30 PM", available: true },
  { label: "04:00 PM", available: true },
  { label: "04:30 PM", available: true },
];

export const INITIAL_QUEUE: QueuePatient[] = [
  { token: 101, name: "Robert Fox", doctor: "Dr. Marcus Lee", status: "In Consultation", estWait: 0 },
  { token: 102, name: "Nadia Hassan", doctor: "Dr. Aisha Rahman", status: "Waiting", estWait: 8 },
  { token: 103, name: "Liam Chen", doctor: "Dr. Sofia Alvarez", status: "Waiting", estWait: 16 },
  { token: 104, name: "Grace Miller", doctor: "Dr. James Okoro", status: "Waiting", estWait: 24 },
  { token: 105, name: "Omar Farouk", doctor: "Dr. Ethan Cole", status: "Waiting", estWait: 32 },
  { token: 106, name: "Ava Thompson", doctor: "Dr. Priya Nair", status: "Waiting", estWait: 40 },
];

export const STATS = [
  { label: "Patients Served", value: "48,200+" },
  { label: "Avg Wait Time", value: "12 min" },
  { label: "Doctors", value: "24" },
  { label: "Satisfaction", value: "98%" },
];

export function initials(name: string): string {
  const cleaned = name.replace(/^Dr\.?\s+/i, "").trim();
  const parts = cleaned.split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

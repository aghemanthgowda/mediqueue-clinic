# MediQueue Clinic

**Premium clinic appointment booking & live patient-queue management.**

MediQueue Clinic is a modern, healthcare-grade web app that lets patients reserve a doctor in seconds, receive a live queue token, and track their position in the queue in real time — no more guessing when it's their turn.

> A **Nexum Projects** project.

---

## Features

- **Sticky navbar** with the MediQueue pulse mark and a primary "Book appointment" CTA.
- **Hero + live stats** — Patients Served, Avg Wait Time, Doctors, and Satisfaction.
- **Doctors directory** — six specialists with colored-initial avatars, ratings, next-available slots, and **live specialty filtering** via chips.
- **Book Appointment flow** — a fully validated modal form (patient name, phone, doctor, date, selectable time slots with disabled/unavailable states, reason). Prefills the doctor when opened from a card, validates required fields inline, and shows a polished confirmation with a generated queue token. Closes on ESC or overlay click.
- **Live Queue board** — a "now serving" token, a full patient queue with statuses (Waiting / In Consultation / Done) and estimated waits, plus a working **Call next patient** button that deterministically advances the queue, and a Reset control.
- **How it works** — Book → Get token → Track queue → Get seen.
- **Accessible & responsive** — dark theme, no horizontal scroll, keyboard-friendly controls, focus states, and ARIA labelling.

All interactions are simulated **client-side** — there is no backend. State is deterministic, so there are no hydration mismatches.

---

## Tech stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS v3** with a custom dark/emerald design system
- **lucide-react** icons
- **next/font** (Inter + Poppins)
- Favicon generated at build time via `next/og` `ImageResponse` (`src/app/icon.tsx`)

---

## Getting started

```bash
# install dependencies
npm install

# start the dev server
npm run dev
# → http://localhost:3000

# production build
npm run build

# run the production server
npm run start

# lint
npm run lint
```

---

## Project structure

```
src/
├─ app/
│  ├─ layout.tsx      # fonts, metadata, BookingProvider
│  ├─ page.tsx        # page composition
│  ├─ icon.tsx        # generated favicon
│  └─ globals.css     # Tailwind layers + base styles
├─ components/
│  ├─ Navbar.tsx
│  ├─ Hero.tsx
│  ├─ Doctors.tsx
│  ├─ LiveQueue.tsx
│  ├─ HowItWorks.tsx
│  ├─ CtaBand.tsx
│  ├─ Footer.tsx
│  ├─ BookingProvider.tsx  # modal context
│  ├─ BookingModal.tsx     # booking form + confirmation
│  └─ Logo.tsx
└─ lib/
   └─ data.ts         # doctors, time slots, queue seed data
```

---

## Design

A calm, trustworthy healthcare aesthetic: near-black surfaces (`#0A0A0B` / `#111114`), an emerald accent (`#10B981`), rounded cards, soft shadows, and clean light text. Fully responsive with no horizontal scroll.

---

© 2026 MediQueue Clinic · A Nexum Projects build

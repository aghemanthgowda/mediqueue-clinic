import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { BookingProvider } from "@/components/BookingProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MediQueue Clinic — Book appointments & track your queue live",
  description:
    "MediQueue Clinic is a premium appointment booking and live patient-queue management system. Book a doctor, get a token, and track your place in the queue in real time.",
  keywords: [
    "clinic",
    "appointment booking",
    "patient queue",
    "healthcare",
    "MediQueue",
    "Nexum Projects",
  ],
  authors: [{ name: "Nexum Projects" }],
  openGraph: {
    title: "MediQueue Clinic",
    description:
      "Premium clinic appointment booking & live patient-queue management.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="bg-base font-sans text-white antialiased">
        <BookingProvider>{children}</BookingProvider>
      </body>
    </html>
  );
}

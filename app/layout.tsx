import React from "react"
import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";

import "./globals.css";

const _inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const _spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title:
    "Vaishno Devi Traders - Servo Controlled Voltage Stabilizers | Hyderabad",
  description:
    "Manufacturer & Supplier of Servo Controlled Voltage Stabilizers (1 kVA – 500 kVA) for homes, lifts & industrial applications. Serving Hyderabad & all Telangana districts.",
  keywords:
    "servo stabilizer, voltage stabilizer, servo controlled voltage stabilizer, Hyderabad, Telangana, lift stabilizer, industrial stabilizer, Vaishno Devi Traders",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}

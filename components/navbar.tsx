"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Why Us", href: "#why-us" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0B1C2D]/90 backdrop-blur-md border-b border-[#1F6AFF]/10">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#" className="flex items-center gap-3">
          <div className="relative h-10 w-10">
            <Image
              src="/Vaishno_Devi_Traders_Logo-removebg-preview.png"
              alt="Vaishno Devi Traders Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="font-heading text-base font-bold tracking-tight text-white leading-tight">
              Vaishno Devi Servo Stabilizers
            </span>
            <span className="text-[10px] text-[#FFD84D] font-medium leading-tight">
              Trusted Power Solutions
            </span>
          </div>
        </a>

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/70 transition-colors hover:text-[#FFD84D]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <Button
            asChild
            className="bg-[#1F6AFF] hover:bg-[#1F6AFF]/90 text-white font-semibold"
          >
            <a
              href="https://wa.me/919121264198?text=Hi%2C%20I%20need%20a%20quote%20for%20a%20Servo%20Stabilizer"
              target="_blank"
              rel="noopener noreferrer"
            >
              Get Quote
            </a>
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="text-white md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {isOpen && (
        <div className="border-t border-[#1F6AFF]/10 bg-[#0B1C2D]/95 backdrop-blur-md md:hidden">
          <div className="flex flex-col gap-1 px-6 py-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-white/80 transition-colors hover:bg-[#1F6AFF]/10 hover:text-white"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 pt-2 border-t border-[#1F6AFF]/10">
              <Button
                asChild
                className="w-full bg-[#1F6AFF] hover:bg-[#1F6AFF]/90 text-white font-semibold"
              >
                <a
                  href="https://wa.me/919121264198?text=Hi%2C%20I%20need%20a%20quote%20for%20a%20Servo%20Stabilizer"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get Quote
                </a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

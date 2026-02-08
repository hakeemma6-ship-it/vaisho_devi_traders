import Image from "next/image";
import { Zap } from "lucide-react";

const links = [
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Why Us", href: "#why-us" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="bg-[#0B1C2D] border-t border-[#1F6AFF]/10">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <div className="relative h-12 w-48">
              <Image
                src="/Vaishno_Devi_Traders_Logo-removebg-preview.png"
                alt="Vaishno Devi Traders Logo"
                fill
                className="object-contain"
              />
            </div>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap items-center justify-center gap-6">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-white/50 transition-colors hover:text-[#FFD84D]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Divider */}
        <div className="mt-8 border-t border-white/10 pt-8">
          <p className="text-center text-xs text-white/30">
            {"\u00A9"} {new Date().getFullYear()} Vaishno Devi Traders. All
            rights reserved. | Secunderabad, Telangana, India
          </p>
        </div>
      </div>
    </footer>
  );
}

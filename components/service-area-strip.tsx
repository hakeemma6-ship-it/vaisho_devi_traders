import { ScrollFade } from "@/components/scroll-fade";
import { MapPin, Clock, Users } from "lucide-react";

const features = [
  { icon: Clock, text: "Fast Response" },
  { icon: Users, text: "Professional Service" },
  { icon: MapPin, text: "Trusted Support" },
];

export function ServiceAreaStrip() {
  return (
    <section className="relative bg-[#0B1C2D] py-16 overflow-hidden">
      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(rgba(31, 106, 255, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(31, 106, 255, 0.3) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Glow accents */}
      <div className="absolute top-0 left-1/4 w-48 h-48 bg-[#1F6AFF]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-32 h-32 bg-[#FFD84D]/5 rounded-full blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 text-center">
        <ScrollFade>
          <p className="text-sm font-semibold tracking-widest uppercase text-[#FFD84D] mb-3">
            Coverage Area
          </p>
          <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl text-balance">
            Serving Hyderabad and All Telangana Districts
          </h2>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-8">
            {features.map((feature) => (
              <div
                key={feature.text}
                className="flex items-center justify-between gap-1"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1F6AFF]/20">
                  <feature.icon className="h-5 w-5 text-[#1F6AFF]" />
                </div>
                <span className="text-sm font-medium text-white/80">
                  {feature.text}
                </span>
              </div>
            ))}
          </div>
        </ScrollFade>
      </div>
    </section>
  );
}

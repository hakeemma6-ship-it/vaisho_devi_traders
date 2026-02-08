import { ScrollFade } from "@/components/scroll-fade";
import { CheckCircle2 } from "lucide-react";

const reasons = [
  "High-quality servo controlled stabilizers",
  "Customized solutions for lifts & industries",
  "Long service life & consistent performance",
  "Expert technical support",
  "Competitive & transparent pricing",
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="py-20 lg:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <ScrollFade>
            <div>
              <h2 className="font-heading text-3xl font-bold text-[#0B1C2D] sm:text-4xl text-balance">
                Engineered for Reliability.{" "}
                <span className="text-[#1F6AFF]">Built for Trust.</span>
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#0B1C2D]/70 max-w-lg">
                With years of expertise in manufacturing servo controlled
                voltage stabilizers, we deliver solutions that protect your
                equipment and keep your operations running smoothly.
              </p>
            </div>
          </ScrollFade>

          <ScrollFade delay={200}>
            <div className="flex flex-col gap-4">
              {reasons.map((reason, i) => (
                <div
                  key={reason}
                  className="flex items-start gap-4 rounded-xl border border-[#0B1C2D]/8 bg-[#F8FAFC] p-5 transition-all hover:border-[#1F6AFF]/20 hover:shadow-md"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1F6AFF]/10">
                    <CheckCircle2 className="h-4 w-4 text-[#1F6AFF]" />
                  </div>
                  <span className="text-sm font-medium text-[#0B1C2D]/80 leading-relaxed">
                    {reason}
                  </span>
                </div>
              ))}
            </div>
          </ScrollFade>
        </div>
      </div>
    </section>
  );
}

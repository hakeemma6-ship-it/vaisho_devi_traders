import { ScrollFade } from "@/components/scroll-fade";
import { Shield, Cpu, Award } from "lucide-react";

const highlights = [
  {
    icon: Shield,
    title: "Precision Control",
    desc: "Maintains Output Voltage within ±1% accuracy for sensitive equipment protection.",
  },
  {
    icon: Cpu,
    title: "Fast Response",
    desc: "Servo motor responds instantly to voltage fluctuations, ensuring uninterrupted power.",
  },
  {
    icon: Award,
    title: "Auto-Regulation",
    desc: "Automatic voltage correction with manual override option for critical applications.",
  },
  {
    icon: Award,
    title: "Efficient Cooling",
    desc: "Advanced air and oil cooling systems prevent overheating during peak loads.",
  },
  {
    icon: Award,
    title: "Multi-Protection",
    desc: "Built-in safeguards against overload, short-circuit, and phase imbalance.",
  },
  {
    icon: Award,
    title: "Energy Efficient",
    desc: "Optimized transformer design reduces power loss and operational costs.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-10 lg:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-6">
        <ScrollFade>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-sm font-semibold tracking-widest uppercase text-[#1F6AFF] mb-3">
              Our Advantages
            </p>
            <h2 className="font-heading text-3xl font-bold text-[#0B1C2D] sm:text-4xl text-balance">
              Why Choose Servo Power Control
            </h2>
          </div>
        </ScrollFade>

        <div className="grid gap-6 md:grid-cols-3">
          {highlights.map((item, i) => (
            <ScrollFade key={item.title} delay={i * 150}>
              <div className="group rounded-2xl border border-[#0B1C2D]/8 bg-[#F8FAFC] p-8 transition-all hover:border-[#1F6AFF]/20 hover:shadow-lg hover:shadow-[#1F6AFF]/5">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#1F6AFF]/10">
                  <item.icon className="h-6 w-6 text-[#1F6AFF]" />
                </div>
                <h3 className="font-heading text-lg font-bold text-[#0B1C2D]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#0B1C2D]/60">
                  {item.desc}
                </p>
              </div>
            </ScrollFade>
          ))}
        </div>

        <ScrollFade>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-sm font-semibold tracking-widest uppercase text-[#1F6AFF] my-10">
              About Us
            </p>
            <h2 className="font-heading text-3xl font-bold text-[#0B1C2D] sm:text-4xl text-balance mb-10">
              Stable Power. Protected Equipment. Proven Reliability.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#0B1C2D]/70">
              We are a trusted,
              manufacturer and supplier of Servo Controlled Voltage Stabilizers,
              delivering reliable and efficient power solutions for residential, commercial, and industrial needs.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#0B1C2D]/70">
              With a strong focus on quality, safety, and performance, our stabilizers are designed to protect critical equipment from voltage fluctuations and ensure smooth, uninterrupted operations. We offer single-phase and three-phase models, available in air-cooled and oil-cooled variants to suit different applications.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#0B1C2D]/70">
              Our products are widely used in,
              lifts, villas, apartments, commercial buildings, factories, and industrial setups. Each stabilizer is built using high-grade components and tested to meet industry standards for durability and precision voltage regulation.
            </p>
          </div>
        </ScrollFade>


      </div>
    </section>
  );
}

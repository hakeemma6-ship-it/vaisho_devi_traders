import { ScrollFade } from "@/components/scroll-fade";
import { Card, CardContent } from "@/components/ui/card";
import { Wrench, Settings, HardDrive, Search, Headphones } from "lucide-react";

const services = [
  {
    icon: HardDrive,
    title: "Manufacturing & Supply",
    desc: "In-house manufacturing of servo controlled voltage stabilizers from 1 kVA to 500 kVA with stringent quality control.",
  },
  {
    icon: Settings,
    title: "Customized Power Solutions",
    desc: "Tailor-made stabilizer configurations designed to match your specific voltage and load requirements.",
  },
  {
    icon: Wrench,
    title: "Installation Support",
    desc: "Professional on-site installation and commissioning by our trained technical team.",
  },
  {
    icon: Search,
    title: "Voltage Problem Diagnosis",
    desc: "Comprehensive site assessment and voltage analysis to identify power quality issues.",
  },
  {
    icon: Headphones,
    title: "After-Sales Technical Support",
    desc: "Dedicated support and maintenance services to keep your equipment running at peak performance.",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-6">
        <ScrollFade>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-sm font-semibold tracking-widest uppercase text-[#1F6AFF] mb-3">
              Our Services
            </p>
            <h2 className="font-heading text-3xl font-bold text-[#0B1C2D] sm:text-4xl text-balance">
              Comprehensive Power Solutions
            </h2>
            <p className="mt-4 text-base text-[#0B1C2D]/60">
              From initial consultation to after-sales support, we provide
              end-to-end services for all your voltage stabilization needs.
            </p>
          </div>
        </ScrollFade>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <ScrollFade key={service.title} delay={i * 100}>
              <Card className="group border-[#0B1C2D]/8 bg-white shadow-sm transition-all hover:shadow-lg hover:shadow-[#1F6AFF]/5 hover:border-[#1F6AFF]/20 h-full">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#1F6AFF]/10 transition-colors group-hover:bg-[#1F6AFF]/20">
                    <service.icon className="h-6 w-6 text-[#1F6AFF]" />
                  </div>
                  <h3 className="font-heading text-base font-bold text-[#0B1C2D]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#0B1C2D]/60">
                    {service.desc}
                  </p>
                </CardContent>
              </Card>
            </ScrollFade>
          ))}
        </div>
      </div>
    </section>
  );
}

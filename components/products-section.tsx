import Image from "next/image";
import { ScrollFade } from "@/components/scroll-fade";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const products = [
  {
    title: "Single Phase Servo Stabilizers",
    range: "1 kVA - 80 kVA",
    cooling: "Air-cooled",
    usage: "Homes & Offices",
    image: "/Single_Phase_Air_Cooled.png",
    desc: "Compact and efficient voltage regulation for residential and small commercial setups. Protects sensitive equipment from harmful fluctuations.",
  },
  {
    title: "Three Phase Servo Stabilizers",
    range: "10 kVA - 500 kVA",
    cooling: "Oil-cooled & Air-cooled",
    usage: "Industrial Use",
    image: "/Three_Phase_Air_Cooled.png",
    desc: "Heavy-duty stabilizers for factories, hospitals, and large commercial installations. Built for continuous duty operation.",
  },
  {
    title: "Three Phase Oil Cooled Servo Stabilizers",
    range: "High Precision",
    cooling: "Engineered for Elevators",
    usage: "Smooth Elevator Operation",
    image: "/Three_Phase_Oil_Cooled.png",
    desc: "Purpose-built for lift and elevator systems. Ensures smooth, jerk-free operation with precise voltage control under dynamic loads.",
  },
];

export function ProductsSection() {
  return (
    <section id="products" className="py-20 lg:py-28 bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-6">
        <ScrollFade>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-sm font-semibold tracking-widest uppercase text-[#1F6AFF] mb-3">
              Our Products
            </p>
            <h2 className="font-heading text-3xl font-bold text-[#0B1C2D] sm:text-4xl text-balance">
              Engineered for Every Power Need
            </h2>
            <p className="mt-4 text-base text-[#0B1C2D]/60">
              From compact residential units to industrial-grade solutions,
              we manufacture stabilizers that deliver consistent, reliable power.
            </p>
          </div>
        </ScrollFade>

        <div className="grid gap-8 md:grid-cols-3">
          {products.map((product, i) => (
            <ScrollFade key={product.title} delay={i * 150}>
              <Card className="group overflow-hidden border-[#0B1C2D]/8 bg-white shadow-sm transition-all hover:shadow-xl hover:shadow-[#1F6AFF]/5 hover:-translate-y-1">
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1C2D]/60 to-transparent" />
                  {/* Blue glow on hover */}
                  <div className="absolute inset-0 bg-[#1F6AFF]/0 transition-all duration-300 group-hover:bg-[#1F6AFF]/10" />
                </div>
                <CardContent className="p-6">
                  <h3 className="font-heading text-lg font-bold text-[#0B1C2D]">
                    {product.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#0B1C2D]/60 leading-relaxed">
                    {product.desc}
                  </p>

                  {/* Specs */}
                  <div className="mt-4 flex flex-col gap-2">
                    <div className="flex items-center justify-between rounded-lg bg-[#F8FAFC] px-3 py-2">
                      <span className="text-xs text-[#0B1C2D]/50">Range</span>
                      <span className="text-xs font-semibold text-[#0B1C2D]">
                        {product.range}
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-lg bg-[#F8FAFC] px-3 py-2">
                      <span className="text-xs text-[#0B1C2D]/50">Cooling</span>
                      <span className="text-xs font-semibold text-[#0B1C2D]">
                        {product.cooling}
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-lg bg-[#F8FAFC] px-3 py-2">
                      <span className="text-xs text-[#0B1C2D]/50">Usage</span>
                      <span className="text-xs font-semibold text-[#0B1C2D]">
                        {product.usage}
                      </span>
                    </div>
                  </div>

                  <Button
                    asChild
                    variant="ghost"
                    className="mt-4 w-full justify-between text-[#1F6AFF] hover:text-[#1F6AFF] hover:bg-[#1F6AFF]/5 font-semibold"
                  >
                    <a
                      href="https://wa.me/919121264198?text=Hi%2C%20I%20need%20a%20quote%20for%20a%20Servo%20Stabilizer"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Enquire Now
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </ScrollFade>
          ))}
        </div>
      </div>
    </section>
  );
}

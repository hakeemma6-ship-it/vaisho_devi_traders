import { ScrollFade } from "@/components/scroll-fade";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    label: "Address",
    value:
      "Flat No. 405, 4th Floor, Vijetha Kamal Residency, S.S. Street, Secunderabad - 500003, Telangana, India",
    href: "https://maps.google.com/?q=Secunderabad+500003+Telangana+India",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 9849000168",
    href: "tel:+919849000168",
  },
  {
    icon: Mail,
    label: "Email",
    value: "vdt_re@yahoo.com",
    href: "mailto:vdt_re@yahoo.com?subject=Enquiry%20about%20Servo%20Voltage%20Stabilizers",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "+91 9121264198",
    href: "https://wa.me/919121264198?text=Hi%2C%20I%20need%20a%20quote%20for%20a%20Servo%20Stabilizer",
  },
];

export function ContactSection() {
  return (
    <section id="contact" className="py-20 lg:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-6">
        <ScrollFade>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-sm font-semibold tracking-widest uppercase text-[#1F6AFF] mb-3">
              Contact Us
            </p>
            <h2 className="font-heading text-3xl font-bold text-[#0B1C2D] sm:text-4xl text-balance">
              Get in Touch for a Custom Quote
            </h2>
            <p className="mt-4 text-base text-[#0B1C2D]/60">
              Reach out to us for pricing, technical specifications, or any
              enquiries about our servo controlled voltage stabilizers.
            </p>
          </div>
        </ScrollFade>

        <div className="mx-auto max-w-3xl">
          <ScrollFade delay={100}>
            <Card className="border-[#0B1C2D]/8 bg-[#F8FAFC] shadow-sm overflow-hidden">
              <CardContent className="p-0">
                {/* Header */}
                <div className="bg-[#0B1C2D] px-8 py-6">
                  <h3 className="font-heading text-lg font-bold text-white">
                    Vaishno Devi Traders
                  </h3>
                  <p className="text-sm text-[#FFD84D] font-medium">
                    Servo Power Solutions
                  </p>
                </div>

                {/* Contact details */}
                <div className="flex flex-col gap-0 divide-y divide-[#0B1C2D]/8">
                  {contactInfo.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.label === "Address" || item.label === "WhatsApp" ? "_blank" : undefined}
                      rel={item.label === "Address" || item.label === "WhatsApp" ? "noopener noreferrer" : undefined}
                      className="flex items-start gap-4 px-8 py-5 transition-colors hover:bg-[#1F6AFF]/5"
                    >
                      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1F6AFF]/10">
                        <item.icon className="h-5 w-5 text-[#1F6AFF]" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-[#0B1C2D]/50 uppercase tracking-wider">
                          {item.label}
                        </p>
                        <p className="mt-1 text-sm font-medium text-[#0B1C2D]">
                          {item.value}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>

                {/* CTA */}
                <div className="px-8 py-6 bg-white border-t border-[#0B1C2D]/8">
                  <Button
                    asChild
                    size="lg"
                    className="w-full bg-[#25D366] hover:bg-[#25D366]/90 text-white font-semibold text-base shadow-lg shadow-[#25D366]/20"
                  >
                    <a
                      href="https://wa.me/919121264198?text=Hi%2C%20I%20need%20a%20quote%20for%20a%20Servo%20Stabilizer"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="mr-2 h-5 w-5" />
                      Get Instant Quote on WhatsApp
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </ScrollFade>
        </div>
      </div>
    </section>
  );
}

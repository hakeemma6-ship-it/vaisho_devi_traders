import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { ProductsSection } from "@/components/products-section";
import { WhyChooseUs } from "@/components/why-choose-us";
import { ServicesSection } from "@/components/services-section";
import { ServiceAreaStrip } from "@/components/service-area-strip";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";

export default function Page() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <ProductsSection />
      <AboutSection />
      <WhyChooseUs />
      <ServicesSection />
      <ServiceAreaStrip />
      <ContactSection />
      <Footer />
    </main>
  );
}

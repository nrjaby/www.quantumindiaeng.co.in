import { HeroSection } from "@/components/home/hero-section";
import { IndustrySection } from "@/components/home/industry-section";
import { IntroSection } from "@/components/home/intro-section";
import { ProductSections } from "@/components/home/product-sections";
import { ResourcesCtaSection } from "@/components/home/resources-cta-section";
import {
  AdvantageSection,
  PartnerSection,
  ServicesSection,
} from "@/components/home/trust-sections";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <IntroSection />
      <ProductSections />
      <IndustrySection />
      <AdvantageSection />
      <ServicesSection />
      <PartnerSection />
      <ResourcesCtaSection />
    </main>
  );
}

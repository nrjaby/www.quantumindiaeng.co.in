import { HeroSection } from "@/components/home/hero-section";
import { IndustrySection } from "@/components/home/industry-section";
import { IntroSection } from "@/components/home/intro-section";
import { ProductSections } from "@/components/home/product-sections";
import { ResourcesCtaSection } from "@/components/home/resources-cta-section";
import {
  AdvantageSection,
  PartnerSection,
  ProofSection,
  ServicesSection,
} from "@/components/home/trust-sections";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <IntroSection />
      <ProductSections />
      <AdvantageSection />
      <ServicesSection />
      <IndustrySection />
      <PartnerSection />
      <ProofSection />
      <ResourcesCtaSection />
    </main>
  );
}

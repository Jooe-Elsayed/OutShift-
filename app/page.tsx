import { ConsultationProvider } from "@/components/layout/ConsultationContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollChoreographer } from "@/components/animations/ScrollChoreographer";
import { HeroSection } from "@/components/sections/HeroSection";
import { ManifestoSection } from "@/components/sections/ManifestoSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WorkflowSection } from "@/components/sections/WorkflowSection";
import { ApproachSection } from "@/components/sections/ApproachSection";
import { ImpactSection } from "@/components/sections/ImpactSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <ConsultationProvider>
      <ScrollChoreographer />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <ManifestoSection />
        <ServicesSection />
        <WorkflowSection />
        <ApproachSection />
        <ImpactSection />
        <WorkSection />
        <AboutSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </ConsultationProvider>
  );
}

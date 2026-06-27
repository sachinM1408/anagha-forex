import HeroSection from "../components/knowledge/HeroSection";
import DocumentationRequirements from "../components/knowledge/DocumentationRequirements";
import BusinessVisitForex from "../components/knowledge/BusinessVisitForex";
import ImportantNote from "../components/knowledge/ImportantNote";
import FAQ from "../components/knowledge/FAQ";
import ContactCTA from "../components/knowledge/ContactCTA";

export default function Knowledge() {
  return (
    <>
      <HeroSection />
      <DocumentationRequirements />
      <BusinessVisitForex />
      <ImportantNote />
      <FAQ />
      <ContactCTA />
    </>
  );
}
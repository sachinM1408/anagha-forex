import HeroSection from "../components/home/HeroSection.jsx"
import ServicesSection from "../components/home/ServicesSection.jsx"
import WhyChooseUsSection from "../components/home/WhyChooseUsSection.jsx"
import ProductsSection from "../components/home/ProductsSection.jsx"
import BranchesSection from "../components/home/BranchesSection.jsx"
import TestimonialSection from "../components/home/TestimonialSection.jsx"
import ContactCTASection from "../components/home/ContactCTASection.jsx"

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <ProductsSection />
      <BranchesSection />
      <TestimonialSection />
      <ContactCTASection />
    </>
  );
}
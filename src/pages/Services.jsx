import ServicesHero from "../components/services/ServicesHero";

import ForeignCurrency from "../components/services/ForeignCurrency";
import OverseasRemittance from "../components/services/OverseasRemittance";
import TravelProtection from "../components/services/TravelProtection";
import TravelSupport from "../components/services/TravelSupport";
import ServicesCTA from "../components/services/ServicesCTA";
import WhyChooseServices from "../components/services/WhyChooseServices";
import GlobalConnectivity from "../components/services/GlobalConnectivity";

export default function Services() {
  return (
    <>
      <ServicesHero />
      <ForeignCurrency />
      <OverseasRemittance />
      <TravelProtection />
      <TravelSupport />
      <GlobalConnectivity />
      <WhyChooseServices />
       <ServicesCTA />
    </>
  );
}
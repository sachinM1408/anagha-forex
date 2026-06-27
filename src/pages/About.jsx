import AboutHeader from "../components/about/AboutHeader";
import CompanyOverview from "../components/about/CompanyOverview";
import VisionMission from "../components/about/VisionMission";
import OurApproach from "../components/about/OurApproach";
import BusinessPrinciples from "../components/about/BusinessPrinciples";
import JourneyTimeline from "../components/about/JourneyTimeline";
import ComplianceStatement from "../components/about/ComplianceStatement";
import Management from "../components/about/Management";

export default function About() {
  return (
    <>
      {/* Hero Section */}
      <AboutHeader />

      {/* Main Content */}
      <section className="bg-gradient-to-br from-white via-slate-50 to-yellow-50 py-24">
        <div className="max-w-7xl mx-auto px-6">

          {/* Top Cards */}
          <div className="grid lg:grid-cols-3 gap-8">
            <CompanyOverview />
            <VisionMission />
            <OurApproach />
          </div>

          {/* Business Principles */}
          <BusinessPrinciples />

        </div>
      </section>

      {/* Company Journey */}
      <JourneyTimeline />

      {/* Compliance */}
      <ComplianceStatement />

      {/* Management */}
      <Management />
    </>
  );
}
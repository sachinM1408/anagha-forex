import {
  CurrencyDollarIcon,
  CreditCardIcon,
  GlobeAltIcon,
  AcademicCapIcon,
  BuildingOffice2Icon,
  ChartBarIcon,
} from "@heroicons/react/24/outline";

const services = [
  {
    title: "Currency Exchange",
    description: "Buy and sell foreign currencies at the best market rates.",
    icon: CurrencyDollarIcon,
  },
  {
    title: "Travel Cards",
    description: "Safe and secure prepaid forex travel cards.",
    icon: CreditCardIcon,
  },
  {
    title: "Money Transfer",
    description: "Fast international remittance services worldwide.",
    icon: GlobeAltIcon,
  },
  {
    title: "Student Remittance",
    description: "Tuition fee transfers for overseas education.",
    icon: AcademicCapIcon,
  },
  {
    title: "Business Payments",
    description: "International payments for import and export businesses.",
    icon: BuildingOffice2Icon,
  },
  {
    title: "Forex Consultation",
    description: "Expert guidance for all your forex requirements.",
    icon: ChartBarIcon,
  },
];

export default function ServicesSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-blue-50 to-white">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center">

          <span className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full text-sm font-semibold">
            What We Offer
          </span>

          <h2 className="mt-4 text-5xl font-bold text-slate-900">
            Our Services
          </h2>

          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            Comprehensive forex and international payment solutions
            designed for individuals, students, travelers and businesses.
          </p>

        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div
                key={index}
                className="
                  group
                  bg-white
                  border
                  border-slate-200
                  rounded-2xl
                  p-8
                  shadow-sm
                  hover:shadow-2xl
                  hover:-translate-y-2
                  transition-all
                  duration-300
                "
              >

                <div className="
                  w-14 h-14
                  flex items-center justify-center
                  rounded-xl
                  bg-yellow-100
                  text-yellow-600
                  group-hover:bg-yellow-500
                  group-hover:text-white
                  transition
                ">
                  <Icon className="w-7 h-7" />
                </div>

                <h3 className="mt-6 text-2xl font-bold text-slate-900">
                  {service.title}
                </h3>

                <p className="mt-4 text-slate-600 leading-relaxed">
                  {service.description}
                </p>

                <button className="mt-6 text-blue-900 font-semibold hover:text-yellow-500 transition">
                  Learn More →
                </button>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}
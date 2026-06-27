import { motion } from "framer-motion";

const journeyData = [
  {
    year: "2024",
    title: "Anagha Forex Private Limited Established",
    description:
      "Establishment of Anagha Forex Private Limited with the objective of providing structured and reliable foreign exchange services.",
  },
  {
    year: "2024",
    title: "Forex Services Commenced",
    description:
      "Commencement of foreign exchange services for individuals and travellers with a focus on transparency and convenience.",
  },
  {
    year: "2025",
    title: "Service Expansion",
    description:
      "Expansion of service accessibility through additional customer touchpoints to better serve customers.",
  },
  {
    year: "2026",
    title: "Growth & Innovation",
    description:
      "Strengthening operations with improved customer support, technology-driven processes, and expanded service offerings.",
  },
  {
    year: "Future",
    title: "Customer First",
    description:
      "Continuous focus on improving customer experience while strengthening service processes with trust, compliance, and innovation.",
  },
];

export default function JourneyTimeline() {
  return (
    <section className="py-24 bg-gradient-to-br from-white via-slate-50 to-yellow-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="inline-block px-5 py-2 rounded-full bg-blue-100 text-blue-700 font-medium">
            Company Growth
          </span>

          <h2 className="text-5xl lg:text-6xl font-bold mt-6 text-slate-900">
            Our <span className="text-blue-600">Journey</span>
          </h2>

          <p className="mt-6 text-xl text-slate-600 max-w-3xl mx-auto">
            Building trust in foreign exchange services through compliance,
            transparency, and customer-focused growth.
          </p>
        </motion.div>

        {/* Timeline */}

        <div className="relative">

          {/* Center Line */}

          <div className="hidden lg:block absolute left-1/2 top-0 h-full w-[3px] bg-blue-200 -translate-x-1/2"></div>

          <div className="space-y-16">

            {journeyData.map((item, index) => {

              const left = index % 2 === 0;

              return (

                <div
                  key={index}
                  className={`relative flex items-center ${
                    left ? "lg:justify-start" : "lg:justify-end"
                  }`}
                >

                  {/* Dot */}

                  <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center justify-center">

                    <motion.div
                      animate={{
                        scale: [1, 1.25, 1],
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: 2,
                      }}
                      className="w-5 h-5 rounded-full bg-blue-600 border-4 border-white shadow-lg"
                    />
                  </div>

                  {/* Card */}

                  <motion.div
                    initial={{
                      opacity: 0,
                      x: left ? -60 : 60,
                    }}
                    whileInView={{
                      opacity: 1,
                      x: 0,
                    }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.6,
                    }}
                    whileHover={{
                      y: -8,
                      scale: 1.02,
                    }}
                    className="w-full lg:w-[46%]"
                  >
                    <div className="bg-white rounded-3xl border border-slate-200 shadow-lg hover:shadow-2xl transition-all duration-300 p-8">

                      <p className="text-blue-600 font-semibold uppercase tracking-wider">
                        {item.year}
                      </p>

                      <h3 className="text-2xl font-bold text-slate-900 mt-3">
                        {item.title}
                      </h3>

                      <p className="text-slate-600 leading-8 mt-4">
                        {item.description}
                      </p>

                    </div>
                  </motion.div>

                </div>

              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
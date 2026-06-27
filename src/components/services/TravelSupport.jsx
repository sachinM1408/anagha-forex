import { motion } from "framer-motion";
import {
  FaPlaneDeparture,
  FaSuitcaseRolling,
  FaCheckCircle,
  FaArrowRight,
} from "react-icons/fa";

import travelSupportImg from "../../assets/images/travel-protection.png";{/*travel-support.png*/}

const features = [
  "Airport Assistance Guidance",
  "Travel Documentation Support",
  "Destination Information",
  "Pre-Travel Consultation",
  "Customer Assistance Throughout the Journey",
];

export default function TravelSupport() {
  return (
    <section className="relative overflow-hidden py-28 bg-[#120B25] text-white">

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#120B25] via-[#2B1857] to-[#090515]" />

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)
          `,
          backgroundSize: "70px 70px",
        }}
      />

      {/* Glow Effects */}
      <div className="absolute top-0 right-0 h-[450px] w-[450px] rounded-full bg-purple-500/10 blur-[170px]" />
      <div className="absolute bottom-0 left-0 h-[450px] w-[450px] rounded-full bg-indigo-500/10 blur-[170px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-20 px-6 lg:grid-cols-2 lg:px-12">

        {/* ================= CONTENT ================= */}

        <motion.div
          initial={{ opacity: 0, x: -70 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* Badge */}

          <div className="inline-flex items-center rounded-full border border-purple-400/30 bg-purple-400/10 px-5 py-2 text-sm font-semibold uppercase tracking-wider text-purple-300">
            <FaPlaneDeparture className="mr-2" />
            Travel Support Assistance
          </div>

          {/* Heading */}

          <h2 className="mt-6 text-4xl font-bold leading-tight md:text-5xl">
            Making Every Journey
            <span className="mt-2 block text-purple-300">
              Simple & Stress-Free
            </span>
          </h2>

          {/* Description */}

          <p className="mt-8 text-lg leading-8 text-gray-300">
            Anagha Forex Private Limited provides essential travel support
            services to simplify international journeys. From airport
            assistance and travel guidance to document support and
            destination-related information, our team helps customers prepare
            for their travel with confidence.
          </p>

          <p className="mt-5 text-lg leading-8 text-gray-300">
            Our objective is to ensure that every traveller experiences a
            smooth, convenient, and well-supported journey before departure
            and throughout their international travel.
          </p>

          {/* Highlights */}

          <h3 className="mt-10 mb-6 text-2xl font-semibold">
            Key Highlights
          </h3>

          <div className="grid gap-4 sm:grid-cols-2">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="flex items-start rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-md transition-all duration-300 hover:border-purple-400/30 hover:bg-white/10"
              >
                <FaCheckCircle className="mt-1 mr-3 flex-shrink-0 text-purple-300" />

                <span className="leading-6 text-gray-200">
                  {feature}
                </span>
              </motion.div>
            ))}
          </div>

          {/* CTA */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            viewport={{ once: true }}
            className="mt-12"
          >
            <button className="group inline-flex items-center rounded-full bg-purple-500 px-8 py-4 font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-purple-400 hover:shadow-xl hover:shadow-purple-500/30">
              Get Travel Assistance

              <FaArrowRight className="ml-3 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </motion.div>

          {/* Stats */}

          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-white/10 pt-8">

            <div className="text-center">
              <h4 className="text-2xl font-bold text-purple-300">
                24×7
              </h4>
              <p className="mt-2 text-sm text-gray-400">
                Customer Support
              </p>
            </div>

            <div className="text-center">
              <h4 className="text-2xl font-bold text-purple-300">
                Global
              </h4>
              <p className="mt-2 text-sm text-gray-400">
                Travel Guidance
              </p>
            </div>

            <div className="text-center">
              <h4 className="text-2xl font-bold text-purple-300">
                Reliable
              </h4>
              <p className="mt-2 text-sm text-gray-400">
                Assistance
              </p>
            </div>

          </div>
            
                </motion.div>

        {/* ================= IMAGE ================= */}

        <motion.div
          initial={{ opacity: 0, x: 70 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="rounded-3xl border border-white/10 bg-white/5 p-3 backdrop-blur-xl shadow-2xl">
            <img
              src={travelSupportImg}
              alt="Travel Support"
              className="w-full rounded-2xl object-cover transition duration-700 hover:scale-105"
            />
          </div>

          {/* Floating Card */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
            className="absolute -bottom-8 -left-8 rounded-2xl border border-purple-400/20 bg-[#1B1235]/90 p-6 backdrop-blur-xl shadow-xl"
          >
            <FaSuitcaseRolling className="mb-3 text-3xl text-purple-300" />

            <h4 className="text-lg font-semibold">
              Travel Assistance
            </h4>

            <p className="mt-2 text-sm leading-6 text-gray-300">
              Airport &
              <br />
              Journey Support
            </p>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
        
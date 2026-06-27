import { motion } from "framer-motion";
import {
  FaShieldAlt,
  FaCheckCircle,
  FaArrowRight,
  FaHeartbeat,
} from "react-icons/fa";

import travelProtectionImg from "../../assets/images/travel-protection.png";

const features = [
  "Comprehensive Travel Insurance Plans",
  "Medical Emergency Coverage",
  "Trip Cancellation & Delay Protection",
  "Lost Baggage Assistance",
  "Worldwide Support Network",
];

export default function TravelProtection() {
  return (
    <section className="relative overflow-hidden py-28 bg-[#041B18] text-white">

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#041B18] via-[#0B3A35] to-[#061214]" />

      {/* Pattern */}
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
      <div className="absolute -top-32 left-0 h-[420px] w-[420px] rounded-full bg-green-500/10 blur-[150px]" />
      <div className="absolute bottom-0 right-0 h-[450px] w-[450px] rounded-full bg-emerald-400/10 blur-[180px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-20 px-6 lg:grid-cols-2 lg:px-12">

        {/* IMAGE */}

        <motion.div
          initial={{ opacity: 0, x: -70 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="rounded-3xl border border-white/10 bg-white/5 p-3 backdrop-blur-xl shadow-2xl">
            <img
              src={travelProtectionImg}
              alt="Travel Protection"
              className="w-full rounded-2xl object-cover transition duration-700 hover:scale-105"
            />
          </div>

          {/* Floating Card */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
            className="absolute -bottom-8 -right-8 rounded-2xl border border-emerald-400/20 bg-[#08221E]/90 p-6 backdrop-blur-xl shadow-xl"
          >
            <FaHeartbeat className="mb-3 text-3xl text-emerald-400" />

            <h4 className="text-lg font-semibold">
              Travel Protected
            </h4>

            <p className="mt-2 text-sm leading-6 text-gray-300">
              24×7 Worldwide
              <br />
              Assistance
            </p>
          </motion.div>
        </motion.div>

        {/* CONTENT */}

        <motion.div
          initial={{ opacity: 0, x: 70 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* Badge */}

          <div className="inline-flex items-center rounded-full border border-emerald-400/30 bg-emerald-400/10 px-5 py-2 text-sm font-semibold uppercase tracking-wider text-emerald-400">
            <FaShieldAlt className="mr-2" />
            Travel Protection Services
          </div>

          {/* Heading */}

          <h2 className="mt-6 text-4xl font-bold leading-tight md:text-5xl">
            Travel with Confidence &
            <span className="mt-2 block text-emerald-400">
              Complete Peace of Mind
            </span>
          </h2>

          {/* Description */}

          <p className="mt-8 text-lg leading-8 text-gray-300">
            International travel comes with exciting opportunities as well as
            unexpected situations. Anagha Forex Private Limited helps travellers
            access travel protection solutions that provide financial assistance
            during medical emergencies, trip interruptions, baggage loss, and
            other unforeseen events.
          </p>

          <p className="mt-5 text-lg leading-8 text-gray-300">
            Our team assists customers in selecting suitable travel insurance
            options based on their destination, travel duration, and specific
            requirements, ensuring a secure and worry-free journey.
          </p>

          {/* Highlights */}

          <h3 className="mt-10 mb-6 text-2xl font-semibold">
            Key Highlights
          </h3>
                    {/* Feature Cards */}

          <div className="grid gap-4 sm:grid-cols-2">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="flex items-start rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-md transition-all duration-300 hover:border-emerald-400/30 hover:bg-white/10"
              >
                <FaCheckCircle className="mt-1 mr-3 flex-shrink-0 text-emerald-400" />

                <span className="leading-6 text-gray-200">
                  {feature}
                </span>
              </motion.div>
            ))}
          </div>

          {/* CTA */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            viewport={{ once: true }}
            className="mt-12"
          >
            <button className="group inline-flex items-center rounded-full bg-emerald-400 px-8 py-4 font-semibold text-black transition-all duration-300 hover:scale-105 hover:bg-emerald-300 hover:shadow-xl hover:shadow-emerald-500/30">
              Explore Protection Plans

              <FaArrowRight className="ml-3 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </motion.div>

          {/* Trust Indicators */}

          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
            <div className="text-center">
              <h4 className="text-2xl font-bold text-emerald-400">
                24×7
              </h4>

              <p className="mt-2 text-sm text-gray-400">
                Emergency Support
              </p>
            </div>

            <div className="text-center">
              <h4 className="text-2xl font-bold text-emerald-400">
                Global
              </h4>

              <p className="mt-2 text-sm text-gray-400">
                Coverage Options
              </p>
            </div>

            <div className="text-center">
              <h4 className="text-2xl font-bold text-emerald-400">
                Reliable
              </h4>

              <p className="mt-2 text-sm text-gray-400">
                Customer Assistance
              </p>
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
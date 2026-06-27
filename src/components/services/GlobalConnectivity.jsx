import { motion } from "framer-motion";
import {
  FaGlobe,
  FaWifi,
  FaCheckCircle,
  FaArrowRight,
} from "react-icons/fa";

import connectivityImg from "../../assets/images/travel-protection.png";{/* global-connectivity.png*/}

const features = [
  "International SIM Cards",
  "eSIM Solutions",
  "Affordable Global Data Plans",
  "Voice & SMS Services",
  "Coverage Across Multiple Countries",
];

export default function GlobalConnectivity() {
  return (
    <section className="relative overflow-hidden bg-[#1A1306] py-28 text-white">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1A1306] via-[#3D2A0D] to-[#090603]" />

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
      <div className="absolute -left-20 top-0 h-[450px] w-[450px] rounded-full bg-orange-500/10 blur-[170px]" />
      <div className="absolute bottom-0 right-0 h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[170px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-20 px-6 lg:grid-cols-2 lg:px-12">

        {/* ================= IMAGE ================= */}

        <motion.div
          initial={{ opacity: 0, x: -70 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-3 backdrop-blur-xl shadow-2xl">
            <img
              src={connectivityImg}
              alt="Global Connectivity"
              className="w-full rounded-2xl object-cover transition duration-700 hover:scale-105"
            />
          </div>

          {/* Floating Card */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
            className="absolute -bottom-8 -right-8 rounded-2xl border border-orange-400/20 bg-[#2A1D08]/90 p-6 backdrop-blur-xl shadow-xl"
          >
            <FaWifi className="mb-3 text-3xl text-orange-400" />

            <h4 className="text-lg font-semibold">
              Global Connectivity
            </h4>

            <p className="mt-2 text-sm leading-6 text-gray-300">
              SIM Cards &
              <br />
              eSIM Solutions
            </p>
          </motion.div>
        </motion.div>

        {/* ================= CONTENT ================= */}

        <motion.div
          initial={{ opacity: 0, x: 70 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* Badge */}

          <div className="inline-flex items-center rounded-full border border-orange-400/30 bg-orange-400/10 px-5 py-2 text-sm font-semibold uppercase tracking-wider text-orange-300">
            <FaGlobe className="mr-2" />
            Global Connectivity Solutions
          </div>

          {/* Heading */}

          <h2 className="mt-6 text-4xl font-bold leading-tight md:text-5xl">
            Stay Connected
            <span className="mt-2 block text-orange-300">
              Wherever You Travel
            </span>
          </h2>

          {/* Description */}

          <p className="mt-8 text-lg leading-8 text-gray-300">
            Anagha Forex Private Limited offers global connectivity
            solutions that help travellers stay connected across
            international destinations. We provide international SIM
            cards and eSIM options that offer reliable voice, SMS,
            and high-speed data services in multiple countries.
          </p>

          <p className="mt-5 text-lg leading-8 text-gray-300">
            Our team assists customers in selecting suitable
            connectivity options based on their destination,
            travel duration, and communication requirements,
            ensuring uninterrupted connectivity throughout
            the journey.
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
                className="flex items-start rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-md transition-all duration-300 hover:border-orange-400/30 hover:bg-white/10"
              >
                <FaCheckCircle className="mt-1 mr-3 flex-shrink-0 text-orange-300" />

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
            <button className="group inline-flex items-center rounded-full bg-orange-400 px-8 py-4 font-semibold text-black transition-all duration-300 hover:scale-105 hover:bg-orange-300 hover:shadow-xl hover:shadow-orange-500/30">
              Explore Connectivity Solutions

              <FaArrowRight className="ml-3 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </motion.div>

          {/* Statistics */}

          <div className="mt-14 grid grid-cols-3 gap-6 border-t border-white/10 pt-8">

            <div className="text-center">
              <h4 className="text-3xl font-bold text-orange-300">
                150+
              </h4>

              <p className="mt-2 text-sm text-gray-400">
                Countries Covered
              </p>
            </div>

            <div className="text-center">
              <h4 className="text-3xl font-bold text-orange-300">
                4G / 5G
              </h4>

              <p className="mt-2 text-sm text-gray-400">
                Network Support
              </p>
            </div>

            <div className="text-center">
              <h4 className="text-3xl font-bold text-orange-300">
                24×7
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
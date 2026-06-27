import { motion } from "framer-motion";
import {
  FaMoneyBillWave,
  FaExchangeAlt,
  FaCheckCircle,
  FaArrowRight,
} from "react-icons/fa";

import foreignCurrencyImg from "../../assets/images/foreign-currency.png";

const features = [
  "Availability of Major International Currencies",
  "Prepaid Multi-Currency Card Options",
  "Transparent Exchange Rates",
  "Structured Documentation Process",
  "Professional Customer Assistance",
];

export default function ForeignCurrency() {
  return (
    <section className="relative overflow-hidden py-28 text-white bg-[#061423]">
      
      {/* DIFFERENT BACKGROUND LAYER (distinct from hero) */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#061423] via-[#0B2A3D] to-[#041018]" />

      {/* soft pattern overlay */}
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

      {/* glow effects */}
      <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-yellow-500/10 blur-[160px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-500/10 blur-[180px] rounded-full" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-20 items-center">

        {/* ================= LEFT IMAGE ================= */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* image container */}
          <div className="rounded-3xl p-3 bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl">
            <img
              src={foreignCurrencyImg}
              alt="Foreign Currency Exchange"
              className="rounded-2xl w-full h-full object-cover hover:scale-105 transition duration-700"
            />
          </div>

          {/* floating badge */}
          <div className="absolute -bottom-10 -right-10 bg-[#0B1F2E]/90 border border-yellow-400/20 backdrop-blur-xl p-5 rounded-2xl shadow-xl">
            <FaMoneyBillWave className="text-yellow-400 text-3xl mb-2" />
            <p className="text-sm text-gray-300">
              Currency Notes & Forex Cards
            </p>
          </div>
        </motion.div>

        {/* ================= RIGHT CONTENT ================= */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          {/* badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 text-sm font-semibold">
            <FaExchangeAlt />
            Foreign Currency Exchange Solutions
          </div>

          {/* heading */}
          <h2 className="mt-6 text-4xl md:text-5xl font-bold leading-tight">
            Convenient Access to{" "}
            <span className="block text-yellow-400">
              Global Currencies
            </span>
          </h2>

          {/* description */}
          <p className="mt-6 text-gray-300 leading-8">
            Anagha Forex Private Limited provides structured foreign
            currency exchange services designed to support international
            travellers, students, and professionals. We facilitate purchase
            and sale of major global currencies in the form of currency notes
            and prepaid multi-currency cards.
          </p>

          <p className="mt-4 text-gray-300 leading-8">
            Our approach focuses on clear documentation guidance, transparent
            pricing, and service reliability. Customers receive assistance
            throughout the process ensuring safe and efficient foreign exchange
            transactions.
          </p>

          {/* features */}
          <h3 className="mt-10 mb-5 text-xl font-semibold text-white">
            Key Highlights
          </h3>

          <div className="grid sm:grid-cols-2 gap-4">
            {features.map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -4 }}
                className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-yellow-400/30 transition"
              >
                <FaCheckCircle className="text-yellow-400 mt-1" />
                <span className="text-gray-200 text-sm">{item}</span>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-10">
            <button className="flex items-center gap-2 bg-yellow-400 text-black px-7 py-3 rounded-full font-semibold hover:scale-105 transition">
              Contact Our Team
              <FaArrowRight />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
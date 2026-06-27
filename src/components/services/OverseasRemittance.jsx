import { motion } from "framer-motion";
import {
  FaUniversity,
  FaPaperPlane,
  FaCheckCircle,
  FaArrowRight,
} from "react-icons/fa";

import remittanceImg from "../../assets/images/overseas-remittance.png";

const features = [
  "Fast International Money Transfers",
  "Secure Banking Channel Integration",
  "Competitive Exchange Rates",
  "End-to-End Transaction Support",
  "Regulatory Compliant Process",
];

export default function OverseasRemittance() {
  return (
    <section className="relative overflow-hidden py-28 text-white bg-[#071A2B]">

      {/* DIFFERENT BACKGROUND THEME */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#071A2B] via-[#0B2F4A] to-[#050F1C]" />

      {/* subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)
          `,
          backgroundSize: "75px 75px",
        }}
      />

      {/* glow */}
      <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-blue-500/10 blur-[160px] rounded-full" />
      <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-cyan-500/10 blur-[180px] rounded-full" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-20 items-center">

        {/* ================= CONTENT (LEFT) ================= */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          {/* badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-blue-400/10 border border-blue-400/30 text-blue-300 text-sm font-semibold">
            <FaUniversity />
            Overseas Remittance Assistance
          </div>

          {/* heading */}
          <h2 className="mt-6 text-4xl md:text-5xl font-bold leading-tight">
            Seamless{" "}
            <span className="block text-blue-300">
              Global Transfers
            </span>
          </h2>

          {/* description */}
          <p className="mt-6 text-gray-300 leading-8">
            We provide secure and efficient overseas remittance services
            enabling individuals, students, and businesses to transfer funds
            internationally with ease. Our process ensures compliance with
            regulatory guidelines while maintaining speed and transparency.
          </p>

          <p className="mt-4 text-gray-300 leading-8">
            Customers benefit from reliable banking partnerships, structured
            documentation support, and real-time assistance throughout the
            transaction lifecycle.
          </p>

          {/* features */}
          <h3 className="mt-10 mb-5 text-xl font-semibold">
            Key Highlights
          </h3>

          <div className="grid sm:grid-cols-2 gap-4">
            {features.map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -4 }}
                className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-blue-400/30 transition"
              >
                <FaCheckCircle className="text-blue-300 mt-1" />
                <span className="text-gray-200 text-sm">{item}</span>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-10">
            <button className="flex items-center gap-2 bg-blue-400 text-black px-7 py-3 rounded-full font-semibold hover:scale-105 transition">
              Initiate Transfer
              <FaArrowRight />
            </button>
          </div>
        </motion.div>

        {/* ================= IMAGE (RIGHT) ================= */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="rounded-3xl p-3 bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl">
            <img
              src={remittanceImg}
              alt="Overseas Remittance"
              className="rounded-2xl w-full h-full object-cover hover:scale-105 transition duration-700"
            />
          </div>

          {/* floating card */}
          <div className="absolute -bottom-10 -left-10 bg-[#0B1F2E]/90 border border-blue-400/20 backdrop-blur-xl p-5 rounded-2xl shadow-xl">
            <FaPaperPlane className="text-blue-300 text-3xl mb-2" />
            <p className="text-sm text-gray-300">
              Secure International Transfers
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
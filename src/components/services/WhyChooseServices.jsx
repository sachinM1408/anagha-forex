import { motion } from "framer-motion";
import {
  FaShieldAlt,
  FaGlobeAsia,
  FaHandHoldingUsd,
  FaHeadset,
} from "react-icons/fa";

const features = [
  {
    icon: <FaShieldAlt />,
    title: "Regulatory Compliance",
    description:
      "Foreign exchange services delivered in accordance with applicable regulatory guidelines and documentation requirements.",
  },
  {
    icon: <FaHandHoldingUsd />,
    title: "Transparent Pricing",
    description:
      "Competitive exchange rates with clear pricing and no hidden surprises throughout the process.",
  },
  {
    icon: <FaGlobeAsia />,
    title: "Complete Travel Solutions",
    description:
      "From foreign currency and remittance to insurance and international connectivity, everything under one roof.",
  },
  {
    icon: <FaHeadset />,
    title: "Dedicated Customer Support",
    description:
      "Professional guidance before, during, and after your international journey with responsive customer assistance.",
  },
];

export default function WhyChooseServices() {
  return (
    <section className="relative overflow-hidden bg-[#08131F] py-24 text-white">

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#08131F] via-[#0D2238] to-[#06101A]" />

      <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-yellow-500/10 blur-[140px]" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[160px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-12">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .7 }}
          viewport={{ once: true }}
          className="text-center"
        >

          <div className="inline-flex items-center rounded-full border border-yellow-400/20 bg-yellow-400/10 px-5 py-2 text-sm font-semibold uppercase tracking-wider text-yellow-400">
            Why Choose Us
          </div>

          <h2 className="mt-6 text-4xl font-bold md:text-5xl">
            Why Choose
            <span className="text-yellow-400"> Anagha Forex?</span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-300">
            We strive to deliver reliable foreign exchange and travel-related
            solutions through transparent processes, professional assistance,
            and customer-focused service.
          </p>

        </motion.div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {features.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.15,
                duration: .6,
              }}
              whileHover={{
                y: -10,
              }}
              viewport={{ once: true }}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all hover:border-yellow-400/30 hover:bg-white/10"
            >

              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-yellow-400/10 text-3xl text-yellow-400">
                {item.icon}
              </div>

              <h3 className="mb-4 text-xl font-semibold">
                {item.title}
              </h3>

              <p className="leading-7 text-gray-400">
                {item.description}
              </p>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}
import { motion } from "framer-motion";
import {
  FaClipboardCheck,
  FaFileAlt,
  FaExchangeAlt,
  FaCheckCircle,
} from "react-icons/fa";

const steps = [
  {
    id: "01",
    icon: <FaClipboardCheck />,
    title: "Choose Your Product",
    description:
      "Select the forex product or service that best suits your travel, education, business, or remittance needs.",
  },
  {
    id: "02",
    icon: <FaFileAlt />,
    title: "Submit Documents",
    description:
      "Provide the required documents for verification in accordance with RBI guidelines.",
  },
  {
    id: "03",
    icon: <FaExchangeAlt />,
    title: "Verification & Processing",
    description:
      "Our experts verify your documents and process your request quickly and securely.",
  },
  {
    id: "04",
    icon: <FaCheckCircle />,
    title: "Receive Your Forex",
    description:
      "Collect your foreign currency, travel card, or complete your international transfer with confidence.",
  },
];

export default function ProductProcess() {
  return (
    <section className="bg-gray-950 py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="text-yellow-400 uppercase tracking-[3px] font-semibold">
            Simple Process
          </span>

          <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-white">
            Get Your Forex in
            <span className="text-yellow-400"> 4 Easy Steps</span>
          </h2>

          <p className="mt-6 text-gray-400 leading-8">
            Our streamlined process ensures quick, secure, and hassle-free
            foreign exchange services for every customer.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              whileHover={{ y: -8 }}
              className="relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm p-8 text-center hover:border-yellow-400/50 transition-all duration-300"
            >
              {/* Step Number */}
              <div className="absolute top-5 right-5 text-5xl font-bold text-white/10">
                {step.id}
              </div>

              {/* Icon */}
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-yellow-400 text-black text-2xl shadow-lg">
                {step.icon}
              </div>

              {/* Title */}
              <h3 className="mt-6 text-2xl font-bold text-white">
                {step.title}
              </h3>

              {/* Description */}
              <p className="mt-4 text-gray-400 leading-7">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
import { motion } from "framer-motion";
import { FaExclamationTriangle, FaInfoCircle } from "react-icons/fa";

export default function ImportantNote() {
  return (
    <section className="bg-slate-950 py-24 px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-yellow-400 font-semibold uppercase tracking-widest">
            Important Information
          </span>

          <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-white">
            Forex Guidelines &{" "}
            <span className="text-yellow-400">Compliance Notes</span>
          </h2>

          <p className="mt-5 text-slate-400">
            Please read the following important points before initiating any foreign exchange transaction.
          </p>
        </motion.div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative bg-slate-900 border border-yellow-400/30 rounded-3xl p-10 shadow-2xl overflow-hidden"
        >
          {/* Glow effect */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-yellow-400/10 rounded-full blur-3xl"></div>

          {/* Icon */}
          <div className="flex items-center gap-3 mb-6">
            <FaExclamationTriangle className="text-yellow-400 text-3xl" />
            <h3 className="text-2xl font-semibold text-white">
              Important Notes
            </h3>
          </div>

          {/* Points */}
          <ul className="space-y-5 text-slate-300 leading-relaxed">
            <li className="flex gap-3">
              <FaInfoCircle className="text-yellow-400 mt-1 flex-shrink-0" />
              Foreign exchange transactions are strictly governed by RBI guidelines and applicable regulations.
            </li>

            <li className="flex gap-3">
              <FaInfoCircle className="text-yellow-400 mt-1 flex-shrink-0" />
              Customers must carry original documents for verification during forex purchase or sale.
            </li>

            <li className="flex gap-3">
              <FaInfoCircle className="text-yellow-400 mt-1 flex-shrink-0" />
              Exchange rates are dynamic and may change without prior notice based on market conditions.
            </li>

            <li className="flex gap-3">
              <FaInfoCircle className="text-yellow-400 mt-1 flex-shrink-0" />
              Unused foreign currency can be reconverted as per RBI permitted limits and rules.
            </li>

            <li className="flex gap-3">
              <FaInfoCircle className="text-yellow-400 mt-1 flex-shrink-0" />
              Transaction receipts must be preserved for future reference and compliance purposes.
            </li>
          </ul>

          {/* Footer note */}
          <div className="mt-10 p-5 border border-yellow-400/20 rounded-2xl bg-yellow-400/5">
            <p className="text-slate-300 text-sm leading-relaxed">
              All foreign exchange services are provided in accordance with applicable RBI regulations and compliance standards. Customers are advised to verify details before proceeding with transactions.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
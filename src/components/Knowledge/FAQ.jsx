import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlus, FaMinus, FaQuestionCircle } from "react-icons/fa";

const faqs = [
  {
    question: "What documents are required for foreign exchange?",
    answer:
      "Generally, you need a valid passport, visa, PAN card, confirmed air ticket, and supporting travel documents depending on your purpose of travel.",
  },
  {
    question: "How much foreign currency can I purchase?",
    answer:
      "The limit depends on RBI guidelines and your travel purpose. Our team will guide you based on current regulations.",
  },
  {
    question: "Can I get foreign exchange for business travel?",
    answer:
      "Yes, business travelers can avail forex services by submitting company invitation letters, travel proof, and required KYC documents.",
  },
  {
    question: "How are exchange rates decided?",
    answer:
      "Exchange rates are determined based on real-time market conditions and may vary during the day.",
  },
  {
    question: "Can unused foreign currency be reconverted?",
    answer:
      "Yes, unused foreign currency can be reconverted back to INR as per RBI guidelines and applicable charges.",
  },
  {
    question: "How long does the forex process take?",
    answer:
      "If all documents are in place, the process is usually quick and can be completed within a short time at our branch.",
  },
  {
    question: "Is PAN card mandatory for forex transactions?",
    answer:
      "Yes, PAN card is mandatory as per RBI compliance for foreign exchange transactions.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-slate-950 py-24 px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-yellow-400 font-semibold uppercase tracking-widest">
            FAQ
          </span>

          <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-white">
            Frequently Asked{" "}
            <span className="text-yellow-400">Questions</span>
          </h2>

          <p className="mt-5 text-slate-400">
            Find quick answers to the most common questions about foreign exchange services.
          </p>
        </motion.div>

        {/* Accordion */}
        <div className="space-y-4">
          {faqs.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              viewport={{ once: true }}
              className="border border-slate-800 rounded-2xl overflow-hidden bg-slate-900"
            >
              {/* Question */}
              <button
                onClick={() => toggle(index)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-800 transition"
              >
                <div className="flex items-center gap-3">
                  <FaQuestionCircle className="text-yellow-400" />
                  <span className="text-white font-medium">
                    {item.question}
                  </span>
                </div>

                <span className="text-yellow-400">
                  {openIndex === index ? <FaMinus /> : <FaPlus />}
                </span>
              </button>

              {/* Answer */}
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-5 pb-5 text-slate-400 leading-relaxed"
                  >
                    {item.answer}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronDown, FaQuestionCircle } from "react-icons/fa";

const faqs = [
  {
    question: "What foreign currencies are available?",
    answer:
      "We provide a wide range of major international currencies, including USD, EUR, GBP, AED, SGD, AUD, CAD, JPY, and many others, subject to availability.",
  },
  {
    question: "What documents are required to purchase foreign currency?",
    answer:
      "The required documents generally include a valid passport, visa (if applicable), confirmed air ticket, PAN card, and any additional documents required under RBI guidelines.",
  },
  {
    question: "Can I reload my Forex Travel Card?",
    answer:
      "Yes. Forex Travel Cards can be reloaded easily while you're abroad, subject to applicable regulations and documentation requirements.",
  },
  {
    question: "How long does an international money transfer take?",
    answer:
      "Processing time depends on the destination country and banking network. Most transfers are completed within one to three working days after successful verification.",
  },
  {
    question: "Are your exchange rates competitive?",
    answer:
      "Yes. We strive to provide transparent and competitive exchange rates with reliable customer service and no hidden surprises.",
  },
  {
    question: "Do you provide forex solutions for students?",
    answer:
      "Absolutely. We assist students with tuition fee transfers, living expense remittances, Forex Travel Cards, and foreign currency requirements for overseas education.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="bg-gray-950 py-24">
      <div className="max-w-5xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="text-yellow-400 uppercase tracking-[3px] font-semibold">
            FAQs
          </span>

          <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-white">
            Frequently Asked Questions
          </h2>

          <p className="mt-6 text-lg text-gray-400 leading-8">
            Find quick answers to the most common questions about our
            foreign exchange products and services.
          </p>
        </motion.div>

        {/* FAQ Items */}
        <div className="mt-16 space-y-5">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <motion.div
                key={index}
                layout
                className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="flex w-full items-center justify-between p-6 text-left"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-400 text-black">
                      <FaQuestionCircle />
                    </div>

                    <h3 className="text-lg md:text-xl font-semibold text-white">
                      {faq.question}
                    </h3>
                  </div>

                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-yellow-400"
                  >
                    <FaChevronDown />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                      }}
                      transition={{ duration: 0.35 }}
                    >
                      <div className="px-6 pb-6 pl-22">
                        <p className="text-gray-400 leading-8">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
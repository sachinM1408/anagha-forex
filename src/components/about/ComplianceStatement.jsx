import { motion } from "framer-motion";
import {
  FaShieldAlt,
  FaFileAlt,
  FaIdCard,
  FaUniversity,
  FaCheckCircle,
} from "react-icons/fa";

const complianceItems = [
  {
    icon: <FaShieldAlt className="text-yellow-400 text-2xl" />,
    title: "Regulatory Compliance",
    description:
      "Anagha Forex Private Limited provides foreign exchange related services in accordance with applicable regulatory guidelines.",
  },
  {
    icon: <FaFileAlt className="text-yellow-400 text-2xl" />,
    title: "Documentation",
    description:
      "Transactions are processed subject to documentation requirements prescribed under the Foreign Exchange Management Act (FEMA) and other applicable regulatory instructions.",
  },
  {
    icon: <FaIdCard className="text-yellow-400 text-2xl" />,
    title: "Customer Verification",
    description:
      "Customers may be required to provide Identity Proof, Address Proof, PAN Card and supporting documents depending on the purpose and nature of the transaction.",
  },
  {
    icon: <FaUniversity className="text-yellow-400 text-2xl" />,
    title: "LRS Guidelines",
    description:
      "Outward remittance transactions are facilitated in accordance with the Liberalised Remittance Scheme (LRS) guidelines issued by the Reserve Bank of India.",
  },
  {
    icon: <FaCheckCircle className="text-yellow-400 text-2xl" />,
    title: "Verification Process",
    description:
      "Every transaction is subject to verification, compliance checks and applicable regulatory procedures before processing.",
  },
];

export default function ComplianceStatement() {
  return (
    <section className="py-24">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="rounded-[36px] overflow-hidden bg-gradient-to-r from-slate-950 via-blue-950 to-slate-950 shadow-2xl"
      >

        <div className="p-10 lg:p-16">

          <p className="text-yellow-400 uppercase tracking-[5px] font-semibold">
            Regulatory Commitment
          </p>

          <h2 className="text-5xl font-bold text-white mt-4 mb-6">
            Compliance Statement
          </h2>

          <p className="text-slate-300 text-lg leading-8 max-w-4xl mb-12">
            We are committed to conducting every foreign exchange
            transaction with transparency, integrity and strict adherence
            to applicable regulatory guidelines, ensuring confidence and
            security for every customer.
          </p>

          <div className="grid md:grid-cols-2 gap-8">

            {complianceItems.map((item, index) => (

              <motion.div
                key={index}
                whileHover={{ scale: 1.03 }}
                className="bg-white/10 backdrop-blur-md rounded-3xl border border-white/10 p-6 hover:border-yellow-400 transition-all duration-300"
              >

                <div className="flex items-start gap-5">

                  <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center">
                    {item.icon}
                  </div>

                  <div>

                    <h3 className="text-xl font-semibold text-white mb-3">
                      {item.title}
                    </h3>

                    <p className="text-slate-300 leading-7">
                      {item.description}
                    </p>

                  </div>

                </div>

              </motion.div>

            ))}

          </div>

          {/* Bottom Notice */}

          <div className="mt-12 rounded-2xl bg-yellow-400 text-slate-900 p-6 shadow-lg">

            <h3 className="text-xl font-bold mb-2">
              Customer Advisory
            </h3>

            <p className="leading-7">
              Documentation requirements may vary depending on the
              transaction type, destination country and prevailing
              regulatory guidelines. Customers are requested to
              carry all required documents for faster processing.
            </p>

          </div>

        </div>

      </motion.div>

    </section>
  );
}
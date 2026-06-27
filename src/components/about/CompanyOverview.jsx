import { motion } from "framer-motion";
import { FaBuilding } from "react-icons/fa";

export default function CompanyOverview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100"
    >
      {/* Top Gradient */}
      <div className="h-2 bg-gradient-to-r from-blue-900 via-blue-700 to-yellow-400"></div>

      <div className="p-8">

        {/* Icon */}
        <div className="w-20 h-20 rounded-full bg-yellow-50 flex items-center justify-center mb-6 shadow">
          <FaBuilding className="text-yellow-500 text-4xl" />
        </div>

        {/* Heading */}
        <h2 className="text-3xl font-bold text-slate-900 mb-6">
          Company Overview
        </h2>

        {/* Introduction */}
        <div className="space-y-5 text-slate-600 leading-8">

          <p>
            <strong className="text-slate-800">
              Anagha Forex Private Limited
            </strong>{" "}
            is engaged in providing reliable foreign exchange
            services with a strong focus on customer satisfaction,
            transparency, and regulatory compliance.
          </p>

          <p>
            We assist individuals, students, business travellers,
            tourists, and corporate customers with secure and
            efficient forex solutions tailored to their travel
            and international financial requirements.
          </p>

        </div>

        {/* Services */}
        <div className="mt-8 bg-yellow-50 rounded-2xl border border-yellow-200 p-6">

          <h3 className="text-xl font-bold text-slate-900 mb-4">
            We Offer Solutions For
          </h3>

          <ul className="space-y-3 text-slate-700">

            <li>✔ Buying Foreign Currency Notes</li>

            <li>✔ Selling Foreign Currency Notes</li>

            <li>✔ Multi Currency Forex Travel Cards</li>

            <li>✔ International Money Transfers</li>

            <li>✔ Student Forex Solutions</li>

            <li>✔ Business & Corporate Forex Services</li>

          </ul>

        </div>

        {/* Commitment */}
        <div className="mt-6 bg-blue-50 rounded-2xl p-6 border border-blue-100">

          <h3 className="font-bold text-slate-900 mb-3">
            Our Commitment
          </h3>

          <p className="text-slate-600 leading-7">
            We are committed to maintaining the highest standards
            of professionalism by ensuring every transaction is
            processed with accuracy, integrity and complete
            transparency.
          </p>

        </div>

        {/* Customer Focus */}
        <div className="mt-6 bg-green-50 rounded-2xl p-6 border border-green-100">

          <h3 className="font-bold text-slate-900 mb-3">
            Customer First
          </h3>

          <p className="text-slate-600 leading-7">
            Our experienced team works closely with every customer
            to simplify foreign exchange procedures, provide
            guidance on documentation, and deliver prompt,
            dependable service from enquiry to completion.
          </p>

        </div>

      </div>
    </motion.div>
  );
}
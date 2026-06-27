import { motion } from "framer-motion";
import {
  FaBriefcase,
  FaFileContract,
  FaPassport,
  FaIdCard,
  FaBuilding,
  FaCheckCircle,
  FaArrowRight,
} from "react-icons/fa";

{/* import businessImg from "../../assets/images/business-travel.png"; */} // add a relevant image

const points = [
  "Valid Passport & Visa",
  "Company Invitation Letter",
  "Business/Employment Proof",
  "PAN Card (Mandatory)",
  "RBI Compliance Documentation",
  "Authorized Travel Purpose Proof",
];

export default function BusinessVisitForex() {
  return (
    <section className="bg-slate-950 py-24 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Image */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative"
        > {/*src={businessImg} */}
          <img
            
            alt="Business Travel Forex"
            className="rounded-3xl shadow-2xl border border-slate-800"
          />

          <div className="absolute -bottom-6 -right-6 bg-yellow-400 text-slate-900 p-4 rounded-2xl shadow-lg font-semibold">
            Business Forex Support
          </div>
        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <span className="text-yellow-400 font-semibold uppercase tracking-widest">
            Foreign Exchange for Business Visits
          </span>

          <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-white">
            Smooth Forex Solutions for
            <span className="text-yellow-400"> Business Travelers</span>
          </h2>

          <p className="mt-6 text-slate-400 leading-relaxed">
            We provide complete foreign exchange assistance for professionals
            traveling abroad for meetings, conferences, business expansion, or
            corporate assignments in compliance with RBI guidelines.
          </p>

          {/* Points */}
          <ul className="mt-8 space-y-4">
            {points.map((item, index) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-3 text-slate-300"
              >
                <FaCheckCircle className="text-yellow-400" />
                {item}
              </motion.li>
            ))}
          </ul>

          {/* CTA */}
          <div className="mt-10 flex gap-4 flex-wrap">
            <button className="inline-flex items-center gap-2 bg-yellow-400 text-slate-900 px-6 py-3 rounded-full font-semibold hover:bg-yellow-300 transition">
              Get Assistance
              <FaArrowRight />
            </button>

            <button className="inline-flex items-center gap-2 border border-yellow-400 text-yellow-400 px-6 py-3 rounded-full font-semibold hover:bg-yellow-400 hover:text-slate-900 transition">
              Contact Expert
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
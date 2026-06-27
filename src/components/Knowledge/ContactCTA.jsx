import { motion } from "framer-motion";
import { FaPhoneAlt, FaHeadset, FaMapMarkerAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function ContactCTA() {
  return (
    <section className="relative bg-slate-950 py-24 px-6 lg:px-8 overflow-hidden">
      
      {/* Background glow */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>

      <div className="max-w-5xl mx-auto text-center relative z-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="text-yellow-400 font-semibold uppercase tracking-widest">
            Need Assistance?
          </span>

          <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-white">
            Talk to Our{" "}
            <span className="text-yellow-400">Forex Experts</span>
          </h2>

          <p className="mt-6 text-slate-400 leading-relaxed">
            Get personalized guidance for foreign exchange, documentation,
            and business travel requirements. Our team is here to assist you
            at every step of your international journey.
          </p>
        </motion.div>

        {/* Feature Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-12 grid md:grid-cols-3 gap-6 text-left"
        >
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <FaHeadset className="text-yellow-400 text-2xl mb-4" />
            <h3 className="text-white font-semibold mb-2">Expert Support</h3>
            <p className="text-slate-400 text-sm">
              Get guidance from experienced forex professionals.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <FaPhoneAlt className="text-yellow-400 text-2xl mb-4" />
            <h3 className="text-white font-semibold mb-2">Quick Response</h3>
            <p className="text-slate-400 text-sm">
              Fast assistance for all your forex-related queries.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <FaMapMarkerAlt className="text-yellow-400 text-2xl mb-4" />
            <h3 className="text-white font-semibold mb-2">Visit Branch</h3>
            <p className="text-slate-400 text-sm">
              Walk into our nearest branch for in-person support.
            </p>
          </div>
        </motion.div>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-col sm:flex-row justify-center gap-4"
        >
          <Link
            to="/contact"
            className="bg-yellow-400 text-slate-900 px-8 py-4 rounded-full font-semibold hover:bg-yellow-300 transition"
          >
            Contact Us
          </Link>

          <Link
            to="/branches"
            className="border border-yellow-400 text-yellow-400 px-8 py-4 rounded-full font-semibold hover:bg-yellow-400 hover:text-slate-900 transition"
          >
            Find Branch
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
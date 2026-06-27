import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

{/* import ctaImage from "../../assets/images/products/product-cta.jpg"; */}

export default function ProductCTA() {
  return (
    <section className="relative overflow-hidden py-28">
      {/* Background */}
      <div className="absolute inset-0">
       {/* <img
          src={ctaImage}
          alt="Contact Anagha Forex"
          className="h-full w-full object-cover"
        />*/}

        <div className="absolute inset-0 bg-black/75"></div>
      </div>

      {/* Decorative Glow */}
      <div className="absolute top-10 left-10 h-72 w-72 rounded-full bg-yellow-400/10 blur-[120px]"></div>
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-yellow-500/10 blur-[140px]"></div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="uppercase tracking-[4px] text-yellow-400 font-semibold"
        >
          Ready to Get Started?
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-6 text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight"
        >
          Your Trusted Partner for
          <span className="text-yellow-400">
            {" "}Foreign Exchange Solutions
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35 }}
          className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-gray-300"
        >
          Whether you're travelling overseas, sending money abroad,
          or looking for reliable forex products, our team is here
          to help with secure, transparent, and personalized services.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 flex flex-wrap justify-center gap-5"
        >
          <Link
            to="/contact"
            className="group inline-flex items-center gap-3 rounded-full bg-yellow-400 px-8 py-4 font-semibold text-black transition duration-300 hover:bg-yellow-300"
          >
            Contact Us

            <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

          <a
            href="tel:+918143440007"
            className="inline-flex items-center gap-3 rounded-full border border-white/30 px-8 py-4 font-semibold text-white transition duration-300 hover:border-yellow-400 hover:text-yellow-400"
          >
            <FaPhoneAlt />

            Call Now
          </a>
        </motion.div>

        {/* Contact Cards */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
          className="mt-16 grid gap-6 md:grid-cols-2"
        >
          <div className="rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur-md">
            <FaPhoneAlt className="mx-auto text-3xl text-yellow-400" />

            <h3 className="mt-4 text-xl font-semibold text-white">
              Call Us
            </h3>

            <p className="mt-2 text-gray-300">
              +91 814 344 0007
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur-md">
            <FaEnvelope className="mx-auto text-3xl text-yellow-400" />

            <h3 className="mt-4 text-xl font-semibold text-white">
              Email Us
            </h3>

            <p className="mt-2 text-gray-300">
              anaghaforex@gmail.com
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
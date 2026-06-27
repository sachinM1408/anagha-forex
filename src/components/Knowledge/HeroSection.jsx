import { motion } from "framer-motion";
import { FaBookOpen, FaGlobe, FaPassport, FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";

{/* import heroBg from "../../assets/images/knowledge-hero.jpg";  style={{ backgroundImage: `url(${heroBg})` }}*/} // Replace with your preferred image

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-cover bg-center"
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-slate-950/80"></div>

      {/* Animated Background Blurs */}
      <motion.div
        animate={{
          x: [0, 40, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-20 left-10 w-72 h-72 bg-yellow-400/10 rounded-full blur-3xl"
      />

      <motion.div
        animate={{
          x: [0, -50, 0],
          y: [0, 40, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-20 right-10 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"
      />

      {/* Floating Icons */}
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-32 left-20 hidden lg:block text-yellow-400/30 text-6xl"
      >
        <FaPassport />
      </motion.div>

      <motion.div
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute top-52 right-24 hidden lg:block text-yellow-400/30 text-5xl"
      >
        <FaGlobe />
      </motion.div>

      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute bottom-32 left-1/4 hidden lg:block text-yellow-400/30 text-5xl"
      >
        <FaBookOpen />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <motion.span
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-block px-5 py-2 rounded-full bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 font-medium tracking-wide"
        >
          Knowledge Center
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-6 text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight"
        >
          <span className="text-white">Travel with</span>{" "}
          <span className="text-yellow-400">Confidence</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mt-8 max-w-3xl mx-auto text-lg md:text-xl text-slate-300 leading-relaxed"
        >
          Learn everything you need to know about foreign exchange,
          documentation requirements, business travel forex, RBI guidelines,
          and answers to the most frequently asked questions before your
          international journey.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-5"
        >
          <Link
            to="#documentation"
            className="group inline-flex items-center gap-3 bg-yellow-400 text-slate-900 px-8 py-4 rounded-full font-semibold hover:bg-yellow-300 transition-all duration-300"
          >
            Explore Knowledge
            <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            to="/contact"
            className="inline-flex items-center gap-3 border border-yellow-400 text-yellow-400 px-8 py-4 rounded-full font-semibold hover:bg-yellow-400 hover:text-slate-900 transition-all duration-300"
          >
            Contact Experts
          </Link>
        </motion.div>
      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 w-full h-28 bg-gradient-to-t from-slate-950 to-transparent"></div>
    </section>
  );
}
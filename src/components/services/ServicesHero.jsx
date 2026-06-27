import { motion } from "framer-motion";
import {
  FaGlobeAsia,
  FaExchangeAlt,
  FaPlaneDeparture,
} from "react-icons/fa";

export default function ServicesHero() {
  return (
    <section className="relative min-h-screen overflow-hidden flex items-center text-white">

      {/* Premium Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#08111F] via-[#10264D] to-[#05080F]" />

      {/* Grid Overlay */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      {/* Premium Glows */}
      <div className="absolute -top-40 -left-32 w-[550px] h-[550px] rounded-full bg-yellow-500/20 blur-[160px]" />

      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-blue-500/20 blur-[170px]" />

      <div className="absolute bottom-20 left-1/3 w-[350px] h-[350px] rounded-full bg-yellow-400/10 blur-[140px]" />

      <div className="absolute top-32 right-1/4 w-[220px] h-[220px] rounded-full bg-indigo-500/10 blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 py-24 grid lg:grid-cols-2 gap-20 items-center">

        {/* LEFT CONTENT */}

        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="inline-flex items-center px-5 py-2 rounded-full border border-yellow-400/30 bg-yellow-400/10 text-yellow-400 font-semibold tracking-wide">
            OUR SERVICES
          </span>

          <h1 className="mt-8 leading-tight">
            <span className="block text-5xl md:text-6xl lg:text-7xl font-bold text-white">
                Global Financial
            </span>

            <span className="block text-5xl md:text-6xl lg:text-7xl font-bold text-yellow-400 mt-2">
                Travel Solutions
            </span>
           </h1>

          <p className="mt-8 text-gray-300 text-lg leading-9 max-w-xl">
            From foreign currency exchange and overseas remittance to
            travel insurance, international SIM cards, and travel
            assistance, Anagha Forex delivers secure, reliable, and
            customer-focused services for every international journey.
          </p>

          <div className="mt-10 flex flex-wrap gap-5">

            <button className="px-8 py-4 bg-yellow-400 text-black rounded-full font-semibold hover:scale-105 transition duration-300 shadow-lg shadow-yellow-500/20">
              Explore Services
            </button>

            <button className="px-8 py-4 border border-yellow-400 text-yellow-400 rounded-full font-semibold hover:bg-yellow-400 hover:text-black transition duration-300">
              Contact Us
            </button>

          </div>
        </motion.div>

        {/* RIGHT CONTENT */}

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="relative flex justify-center"
        >

          {/* Outer Glow */}
          <div className="absolute w-[520px] h-[520px] rounded-full bg-yellow-500/10 blur-[80px]" />

          {/* Rotating Ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              repeat: Infinity,
              duration: 35,
              ease: "linear",
            }}
            className="absolute w-[460px] h-[460px] rounded-full border border-yellow-400/20 border-dashed"
          />

          {/* Outer Circle */}
          <div className="relative w-[420px] h-[420px] rounded-full border border-yellow-400/20 bg-white/5 backdrop-blur-xl flex items-center justify-center">

            {/* Inner Circle */}
            <div className="w-72 h-72 rounded-full bg-[#0A0F18] border border-yellow-400/20 flex items-center justify-center shadow-2xl">

              <FaGlobeAsia className="text-yellow-400 text-8xl" />

            </div>

            {/* Exchange */}

            <motion.div
              animate={{
                y: [0, -15, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 4,
              }}
              className="absolute top-10 right-6"
            >
              <div className="w-20 h-20 rounded-full bg-[#152340] border border-yellow-400/20 flex items-center justify-center shadow-xl">

                <FaExchangeAlt className="text-yellow-400 text-3xl" />

              </div>
            </motion.div>

            {/* Plane */}

            <motion.div
              animate={{
                y: [0, 18, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 5,
              }}
              className="absolute bottom-12 left-4"
            >
              <div className="w-20 h-20 rounded-full bg-[#152340] border border-yellow-400/20 flex items-center justify-center shadow-xl">

                <FaPlaneDeparture className="text-yellow-400 text-3xl" />

              </div>
            </motion.div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}
import { motion } from "framer-motion";
import { FaArrowRight, FaBoxOpen } from "react-icons/fa";
import { Link } from "react-router-dom";

{/* import heroImage from "../../assets/images/products/products-hero.jpg"; */}

export default function ProductHero() {
  return (
    <section className="relative h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        {/* {heroImage}*/}<img
          alt="Anagha Forex Products"
          className="w-full h-full object-cover"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/50"></div>
      </div>

      {/* Decorative Blur */}
      <div className="absolute -top-24 right-0 w-96 h-96 bg-yellow-400/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-yellow-500/10 blur-[100px] rounded-full"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full">
        <div className="max-w-3xl">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-yellow-400/10 border border-yellow-400/30 text-yellow-300 px-5 py-2 rounded-full mb-6"
          >
            <FaBoxOpen />
            <span className="text-sm font-semibold tracking-wide uppercase">
              Premium Forex Products
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight"
          >
            <span className="text-white">
              Foreign Exchange
            </span>

            <br />

            <span className="text-yellow-400">
              Products &
            </span>

            <span className="text-white">
              {" "}Solutions
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="mt-8 text-lg md:text-xl text-gray-300 leading-8 max-w-2xl"
          >
            Whether you're travelling abroad, studying overseas,
            managing business transactions, or sending money
            internationally, Anagha Forex offers secure, reliable,
            and customer-focused foreign exchange products tailored
            to your needs.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-10 flex flex-wrap gap-5"
          >
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 bg-yellow-400 hover:bg-yellow-300 text-black font-semibold px-8 py-4 rounded-full transition duration-300"
            >
              Contact Us

              <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              to="/services"
              className="inline-flex items-center gap-3 border border-white/40 hover:border-yellow-400 text-white hover:text-yellow-400 px-8 py-4 rounded-full transition duration-300"
            >
              Explore Services
            </Link>
          </motion.div>

          {/* Bottom Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              ["20+", "Currencies"],
              ["100%", "Secure"],
              ["Fast", "Processing"],
              ["Trusted", "Support"],
            ].map(([title, subtitle]) => (
              <div key={title}>
                <h3 className="text-3xl font-bold text-yellow-400">
                  {title}
                </h3>

                <p className="text-gray-300 mt-1">
                  {subtitle}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-gray-950 to-transparent"></div>
    </section>
  );
}
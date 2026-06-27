import { motion } from "framer-motion";
import { FaPhoneAlt, FaEnvelope, FaArrowRight } from "react-icons/fa";

export default function ServicesCTA() {
  return (
    <section className="relative overflow-hidden py-28 bg-[#04111F] text-white">

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#04111F] via-[#0B2038] to-[#04111F]" />

      {/* Glow */}
      <div className="absolute -top-20 left-20 h-72 w-72 rounded-full bg-yellow-500/10 blur-[130px]" />
      <div className="absolute bottom-0 right-10 h-96 w-96 rounded-full bg-blue-500/10 blur-[160px]" />

      <div className="relative mx-auto max-w-6xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
          className="rounded-[40px] border border-white/10 bg-white/5 p-12 backdrop-blur-xl shadow-2xl text-center"
        >

          {/* Badge */}

          <div className="inline-block rounded-full bg-yellow-400/10 border border-yellow-400/20 px-5 py-2 text-sm font-semibold uppercase tracking-wider text-yellow-400">
            Ready to Get Started?
          </div>

          {/* Heading */}

          <h2 className="mt-8 text-4xl md:text-6xl font-bold leading-tight">
            Let's Make Your
            <span className="block text-yellow-400">
              International Journey Easy
            </span>
          </h2>

          {/* Description */}

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-gray-300">
            Whether you need foreign currency exchange, overseas remittance,
            travel insurance, international SIM cards, or complete travel
            support, our experienced team is here to guide you every step
            of the way.
          </p>

          {/* Buttons */}

          <div className="mt-12 flex flex-wrap justify-center gap-5">

            <button className="group inline-flex items-center rounded-full bg-yellow-400 px-8 py-4 font-semibold text-black transition hover:scale-105 hover:bg-yellow-300 hover:shadow-xl hover:shadow-yellow-500/30">

              <FaPhoneAlt className="mr-3"/>

              Contact Us

              <FaArrowRight className="ml-3 transition group-hover:translate-x-1"/>

            </button>

            <button className="group inline-flex items-center rounded-full border border-white/20 bg-white/5 px-8 py-4 font-semibold transition hover:border-yellow-400 hover:bg-white/10">

              <FaEnvelope className="mr-3 text-yellow-400"/>

              Get a Quote

            </button>

          </div>

          {/* Statistics */}

          <div className="mt-20 grid gap-8 md:grid-cols-4">

            <div>
              <h3 className="text-4xl font-bold text-yellow-400">
                25+
              </h3>

              <p className="mt-2 text-gray-400">
                Global Currencies
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-bold text-yellow-400">
                150+
              </h3>

              <p className="mt-2 text-gray-400">
                Countries Served
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-bold text-yellow-400">
                24×7
              </h3>

              <p className="mt-2 text-gray-400">
                Customer Assistance
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-bold text-yellow-400">
                Trusted
              </h3>

              <p className="mt-2 text-gray-400">
                Professional Service
              </p>
            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}
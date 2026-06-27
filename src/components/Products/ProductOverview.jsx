import { motion } from "framer-motion";
import {
  FaCheckCircle,
  FaMoneyBillWave,
  FaPassport,
  FaGlobeAsia,
  FaArrowRight,
} from "react-icons/fa";

{/* import overviewImg from "../../assets/images/products/product-overview.jpg"; */}

const highlights = [
  {
    icon: <FaMoneyBillWave className="text-yellow-400 text-xl" />,
    title: "Competitive Exchange Rates",
  },
  {
    icon: <FaPassport className="text-yellow-400 text-xl" />,
    title: "Travel-Friendly Forex Solutions",
  },
  {
    icon: <FaGlobeAsia className="text-yellow-400 text-xl" />,
    title: "Global Currency Support",
  },
];

export default function ProductOverview() {
  return (
    <section className="bg-gray-950 py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="overflow-hidden rounded-3xl shadow-2xl">{/*{overviewImg} */}
              <img
                src=''
                alt="Forex Products"
                className="w-full h-[550px] object-cover hover:scale-105 transition duration-700"
              />
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-8 -right-6 bg-white rounded-2xl shadow-2xl px-6 py-5 hidden md:block">
              <h3 className="text-3xl font-bold text-yellow-500">
                20+
              </h3>

              <p className="text-gray-700 font-medium">
                Major Currencies Available
              </p>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >

            <span className="text-yellow-400 uppercase tracking-[3px] font-semibold">
              Our Products
            </span>

            <h2 className="mt-4 text-4xl lg:text-5xl font-bold leading-tight text-white">
              Forex Products Designed
              <span className="text-yellow-400">
                {" "}For Every International Journey
              </span>
            </h2>

            <p className="mt-8 text-lg leading-8 text-gray-300">
              At Anagha Forex, we provide a complete range of foreign
              exchange products designed to make international travel,
              education, business, and overseas payments simple,
              secure, and hassle-free.
            </p>

            <p className="mt-5 text-gray-400 leading-8">
              Whether you're purchasing foreign currency, using a
              prepaid travel card, transferring funds abroad, or
              planning an overseas trip, our experienced team ensures
              personalized assistance with transparent pricing and
              reliable service.
            </p>

            {/* Highlights */}
            <div className="mt-10 space-y-5">

              {highlights.map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{ x: 8 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-full bg-yellow-400/10 flex items-center justify-center">
                    {item.icon}
                  </div>

                  <div className="flex items-center gap-3">
                    <FaCheckCircle className="text-green-400" />

                    <p className="text-white font-medium">
                      {item.title}
                    </p>
                  </div>
                </motion.div>
              ))}

            </div>

            {/* Button */}
            <motion.button
              whileHover={{ x: 5 }}
              className="mt-10 inline-flex items-center gap-3 bg-yellow-400 hover:bg-yellow-300 text-black font-semibold px-7 py-4 rounded-full transition"
            >
              Explore Products

              <FaArrowRight />
            </motion.button>

          </motion.div>

        </div>

      </div>
    </section>
  );
}
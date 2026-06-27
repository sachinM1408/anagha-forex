import { motion } from "framer-motion";
import {
  FaCheckCircle,
  FaShieldAlt,
  FaMoneyBillWave,
  FaGlobeAsia,
  FaUserTie,
  FaHeadset,
} from "react-icons/fa";

{/* import whyChooseImg from "../../assets/images/products/why-choose-products.jpg"; */}

const reasons = [
  {
    icon: <FaShieldAlt className="text-yellow-400 text-2xl" />,
    title: "Trusted & Secure",
    description:
      "Every transaction is handled securely with complete transparency and regulatory compliance.",
  },
  {
    icon: <FaMoneyBillWave className="text-yellow-400 text-2xl" />,
    title: "Competitive Exchange Rates",
    description:
      "We provide fair and competitive foreign exchange rates with no hidden charges.",
  },
  {
    icon: <FaGlobeAsia className="text-yellow-400 text-2xl" />,
    title: "Wide Range of Forex Services",
    description:
      "From foreign currency exchange to travel cards and overseas remittances, we offer complete forex solutions.",
  },
  {
    icon: <FaUserTie className="text-yellow-400 text-2xl" />,
    title: "Experienced Professionals",
    description:
      "Our knowledgeable team provides personalized guidance for every customer requirement.",
  },
  {
    icon: <FaHeadset className="text-yellow-400 text-2xl" />,
    title: "Dedicated Customer Support",
    description:
      "Friendly support before, during, and after your transaction to ensure a seamless experience.",
  },
];
export default function WhyChooseProducts() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Image */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/*<img
              src={whyChooseImg}
              alt="Why Choose Anagha Forex"
              className="rounded-3xl shadow-2xl w-full h-[650px] object-cover"
            />*/}

            {/* Floating Badge */}
            <div className="absolute bottom-8 left-8 bg-yellow-400 text-black px-6 py-4 rounded-2xl shadow-xl">
              <h3 className="text-3xl font-bold">100%</h3>
              <p className="font-semibold">
                Customer Focused
              </p>
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="uppercase tracking-[3px] text-yellow-500 font-semibold">
              Why Choose Us
            </span>

            <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Why Customers Trust
              <span className="text-yellow-500">
                {" "}Anagha Forex
              </span>
            </h2>

            <p className="mt-6 text-lg text-gray-600 leading-8">
              We combine industry expertise, reliable service, and customer-first
              support to provide secure and efficient foreign exchange solutions
              for every international journey.
            </p>

            {/* Feature Cards */}
            <div className="mt-10 space-y-5">

              {reasons.map((reason, index) => (
                <motion.div
                  key={index}
                  whileHover={{ x: 8 }}
                  className="flex gap-5 bg-gray-50 rounded-2xl p-5 border border-gray-100 hover:border-yellow-300 hover:shadow-lg transition-all"
                >
                  <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-yellow-100 flex items-center justify-center">
                    {reason.icon}
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">
                      {reason.title}
                    </h3>

                    <p className="mt-2 text-gray-600 leading-7">
                      {reason.description}
                    </p>
                  </div>
                </motion.div>
              ))}

            </div>

            {/* Bottom Points */}
            <div className="mt-10 grid grid-cols-2 gap-4">

              {[
                "Reliable Service",
                "Quick Processing",
                "Transparent Pricing",
                "Expert Guidance",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3"
                >
                  <FaCheckCircle className="text-green-500" />

                  <span className="font-medium text-gray-700">
                    {item}
                  </span>
                </div>
              ))}

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}
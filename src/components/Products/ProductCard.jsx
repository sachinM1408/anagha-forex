import { motion } from "framer-motion";
import { FaArrowRight, FaCheckCircle } from "react-icons/fa";

export default function ProductCard({ product }) {
  const { icon: Icon, image, title, description, features } = product;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      whileHover={{ y: -10 }}
      className="group overflow-hidden rounded-3xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500"
    >
      {/* Image */}
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

        {/* Icon */}
        <div className="absolute top-5 left-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-400 text-black shadow-lg">
          <Icon className="text-2xl" />
        </div>
      </div>

      {/* Content */}
      <div className="p-8">
        <h3 className="text-2xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-yellow-500">
          {title}
        </h3>

        <p className="mt-4 text-gray-600 leading-7">
          {description}
        </p>

        {/* Divider */}
        <div className="my-6 h-px bg-gray-200"></div>

        {/* Features */}
        <div className="space-y-3">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              whileHover={{ x: 5 }}
              className="flex items-center gap-3"
            >
              <FaCheckCircle className="text-green-500 flex-shrink-0" />

              <span className="text-gray-700">{feature}</span>
            </motion.div>
          ))}
        </div>

        {/* Button */}
        <motion.button
          whileHover={{ x: 5 }}
          className="mt-8 inline-flex items-center gap-3 rounded-full bg-yellow-400 px-6 py-3 font-semibold text-black transition duration-300 hover:bg-yellow-300"
        >
          Learn More

          <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
        </motion.button>
      </div>
    </motion.div>
  );
}
import { motion } from "framer-motion";
import { FaBoxOpen } from "react-icons/fa";

import ProductCard from "./ProductCard";
import productsData from "./productsData";

export default function ProductGrid() {
  return (
    <section className="relative py-24 bg-gradient-to-b from-white via-gray-50 to-white overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-yellow-400/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-yellow-100 text-yellow-600 px-5 py-2 rounded-full font-semibold text-sm uppercase tracking-wider">
            <FaBoxOpen />
            Our Forex Products
          </div>

          <h2 className="mt-6 text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
            Comprehensive Forex Solutions for Every Need
          </h2>

          <p className="mt-6 text-lg text-gray-600 leading-8">
            Whether you're travelling abroad, studying overseas, or managing
            international business, Anagha Forex offers a complete range of
            secure and reliable foreign exchange products tailored to your
            requirements.
          </p>
        </motion.div>

        {/* Product Cards */}
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {productsData.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
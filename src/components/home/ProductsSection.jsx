export default function ProductsSection() {
  const products = [
  {
    icon: "💱",
    title: "Foreign Currency Notes",
    description:
      "Major global currencies available instantly at competitive exchange rates.",
  },
  {
    icon: "💳",
    title: "Multi Currency Forex Cards",
    description:
      "Load multiple currencies on a single card for safe and convenient travel.",
  },
  {
    icon: "🌍",
    title: "International Fund Transfers",
    description:
      "Fast, secure and reliable overseas remittance solutions.",
  },
  {
    icon: "🛡️",
    title: "Travel Protection Plans",
    description:
      "Comprehensive travel protection for international journeys.",
  },
  {
    icon: "✈️",
    title: "Travel Assistance Services",
    description:
      "End-to-end support and guidance for international travelers.",
  },
  {
    icon: "📞",
    title: "International Communication Cards",
    description:
      "Affordable international communication solutions for travelers.",
  },
];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center">

          <span className="inline-block bg-blue-100 text-blue-700 px-5 py-2 rounded-full text-sm font-semibold">
            Forex Products
          </span>

          <h2 className="mt-6 text-5xl font-bold text-slate-900">
            Our Products
          </h2>

          <p className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">
            Comprehensive forex and travel solutions designed for students,
            tourists, professionals and businesses worldwide.
          </p>

        </div>

        {/* Product Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

          {products.map((product, index) => (
            <div
              key={index}
              className="
                group
                bg-white
                border border-slate-200
                rounded-3xl
                p-8
                shadow-sm
                hover:shadow-2xl
                hover:-translate-y-3
                transition-all
                duration-500
                overflow-hidden
                relative
              "
            >

              {/* Background Glow */}
              <div className="
                absolute
                top-0
                right-0
                w-32
                h-32
                bg-yellow-100
                rounded-full
                blur-3xl
                opacity-0
                group-hover:opacity-100
                transition
                duration-500
              "></div>

              <div className="relative z-10">

                {/* Icon */}
                <div className="
                  text-6xl
                  transition-all
                  duration-500
                  group-hover:scale-110
                ">
                  {product.icon}
                </div>

                {/* Title */}
                <h3 className="mt-6 text-2xl font-bold text-slate-900">
                  {product.title}
                </h3>

                {/* Description */}
                <p className="mt-4 text-slate-600 leading-relaxed">
                  {product.description}
                </p>

                {/* Button */}
                <button className="
                  mt-6
                  text-blue-900
                  font-semibold
                  hover:text-yellow-500
                  transition
                ">
                  Learn More →
                </button>

              </div>

            </div>
          ))}

        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">

          <button className="
            bg-yellow-500
            hover:bg-yellow-400
            text-white
            px-8
            py-4
            rounded-xl
            font-semibold
            shadow-lg
            transition
          ">
            Explore All Products
          </button>

        </div>

      </div>
    </section>
  );
}
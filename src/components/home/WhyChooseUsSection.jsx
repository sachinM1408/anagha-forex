export default function WhyChooseUsSection() {
  const features = [
    {
      icon: "🏦",
      title: "Authorized Dealer",
      description:
        "Fully compliant and trusted forex services for individuals and businesses.",
    },
    {
      icon: "🔒",
      title: "Secure Transactions",
      description:
        "Safe and transparent international transfers with complete security.",
    },
    {
      icon: "💰",
      title: "Best Rates",
      description:
        "Competitive exchange rates across major global currencies.",
    },
    {
      icon: "🤝",
      title: "Customer Support",
      description:
        "Dedicated assistance and guidance throughout every transaction.",
    },
  ];

  return (
    <section
      className="
        py-24
        bg-[radial-gradient(circle_at_top,_#1e3a8a_0%,_#0f172a_45%,_#020617_100%)]
        text-white
        overflow-hidden
      "
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center">

          <span className="inline-block bg-yellow-500/20 text-yellow-400 px-5 py-2 rounded-full text-sm font-semibold">
            Why Customers Trust Us
          </span>

          <h2 className="mt-6 text-5xl lg:text-6xl font-bold">
            Why Choose
            <span className="text-yellow-400"> Anagha Forex?</span>
          </h2>

          <p className="mt-5 text-slate-300 text-lg max-w-3xl mx-auto">
            Trusted foreign exchange partner providing secure transactions,
            competitive rates and world-class customer support.
          </p>

        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">

          {features.map((item, index) => (
            <div
              key={index}
              className={`
                group
                relative
                p-8
                rounded-3xl
                bg-white/10
                backdrop-blur-lg
                border border-white/10
                hover:-translate-y-4
                hover:scale-105
                hover:bg-white/20
                hover:shadow-[0_0_40px_rgba(255,215,0,0.25)]
                transition-all
                duration-500
                cursor-pointer
                ${index % 2 === 1 ? "lg:mt-8" : ""}
              `}
            >
              {/* Gold Glow */}
              <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 bg-gradient-to-r from-yellow-500/10 to-yellow-300/5 transition duration-500"></div>

              <div className="relative z-10">

                {/* Icon */}
                <div
                  className="
                    text-5xl
                    transition-all
                    duration-500
                    group-hover:scale-125
                    group-hover:rotate-6
                  "
                >
                  {item.icon}
                </div>

                {/* Title */}
                <h3 className="mt-6 text-2xl font-bold text-white">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="mt-4 text-slate-300 leading-relaxed">
                  {item.description}
                </p>

              </div>
            </div>
          ))}

        </div>

        {/* Bottom Stats */}
        <div className="grid md:grid-cols-4 gap-8 mt-20 text-center">

          <div>
            <h3 className="text-4xl font-bold text-yellow-400">10+</h3>
            <p className="text-slate-300 mt-2">
              Years Experience
            </p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-yellow-400">100+</h3>
            <p className="text-slate-300 mt-2">
              Countries Supported
            </p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-yellow-400">24/7</h3>
            <p className="text-slate-300 mt-2">
              Customer Support
            </p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-yellow-400">100%</h3>
            <p className="text-slate-300 mt-2">
              Secure Transactions
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
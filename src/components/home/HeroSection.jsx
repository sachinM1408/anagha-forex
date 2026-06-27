import forexGlobe from "../../assets/images/forex-globe.png";

export default function HeroSection() {
  return (
    
    <section className="bg-gradient-to-br from-slate-50 via-white to-blue-50 overflow-hidden">

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[42%_58%] gap-6 items-center">

        {/* Left Content */}
        <div>

          <span className="inline-block bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full text-sm font-semibold">
            Trusted by Thousands Worldwide
          </span>

          <h1 className="mt-6 text-5xl lg:text-7xl font-extrabold leading-tight text-slate-900">
            Your Trusted
            <br />
            <span className="text-yellow-500">
              Forex Partner
            </span>
          </h1>

          <p className="mt-6 text-lg lg:text-xl text-slate-600 max-w-xl leading-relaxed">
            Reliable foreign exchange services, travel cards,
            international money transfers and expert forex
            consultation at competitive rates.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap gap-4">

            <button className="bg-yellow-500 hover:bg-yellow-400 text-white px-8 py-4 rounded-xl font-semibold shadow-lg transition duration-300">
              Get Started
            </button>

            <button className="border border-slate-300 hover:bg-slate-100 px-8 py-4 rounded-xl font-semibold text-slate-800 transition duration-300">
              Explore Services
            </button>

          </div>

          {/* Trust Indicators */}
          <div className="mt-14 flex flex-wrap gap-10">

            <div>
              <h3 className="text-2xl font-bold text-slate-900">
                100%
              </h3>
              <p className="text-slate-500 text-sm">
                Secure Transactions
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-slate-900">
                100+
              </h3>
              <p className="text-slate-500 text-sm">
                Countries Supported
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-slate-900">
                24/7
              </h3>
              <p className="text-slate-500 text-sm">
                Customer Support
              </p>
            </div>

          </div>

        </div>

        {/* Right Image */}
        <div className="relative flex justify-end items-center">

          {/* Background Glow */}
          <div className="absolute w-[700px] h-[700px] bg-yellow-300 opacity-20 blur-[120px] rounded-full"></div>

          <img
            src={forexGlobe}
            alt="Forex Global Services"
            className="
              relative z-10
              w-[650px]
              lg:w-[800px]
              xl:w-[900px]
              max-w-none
              h-auto
              object-contain
              drop-shadow-2xl
            "
          />

        </div>

      </div>

    </section>
  );
}
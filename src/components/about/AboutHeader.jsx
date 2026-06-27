import { motion } from "framer-motion";

export default function AboutHeader() {
  return (
    <section className="relative bg-white overflow-hidden pt-40 pb-28">

  {/* Background Decorations */}
  <div className="absolute top-20 left-0 w-80 h-80 bg-yellow-100 rounded-full blur-3xl opacity-40"></div>

  <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-40"></div>

  <div className="relative max-w-7xl mx-auto px-6 text-center">

      <p className="uppercase tracking-[6px] text-yellow-500 font-semibold mb-5">
          ABOUT ANAGHA FOREX
      </p>

      <h1 className="text-6xl lg:text-7xl font-black leading-tight text-slate-900">
          Our
          <span className="text-yellow-500"> Values</span>,
          <br />
          Vision &
          <span className="text-blue-900"> Approach</span>
      </h1>

      <p className="mt-8 max-w-3xl mx-auto text-xl text-slate-600 leading-relaxed">
          Delivering trusted foreign exchange solutions with transparency,
          compliance and customer-focused service across India.
      </p>

      <div className="w-24 h-1 bg-yellow-500 rounded-full mx-auto mt-10"></div>

  </div>

</section>
  );
}
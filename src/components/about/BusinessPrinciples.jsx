import { motion } from "framer-motion";
import {
  FaHandshake,
  FaClipboardList,
  FaUsers,
  FaShieldAlt,
} from "react-icons/fa";

const principles = [
  {
    icon: <FaHandshake className="text-yellow-500 text-3xl" />,
    title: "Service Responsibility",
    description:
      "Understanding customer requirements and providing appropriate foreign exchange solutions with clarity and professionalism.",
    bg: "bg-yellow-50",
    border: "border-yellow-200",
  },
  {
    icon: <FaClipboardList className="text-blue-700 text-3xl" />,
    title: "Transparent Process",
    description:
      "Providing clear information regarding documentation, applicable regulations, exchange rates and processing timelines.",
    bg: "bg-blue-50",
    border: "border-blue-200",
  },
  {
    icon: <FaUsers className="text-green-600 text-3xl" />,
    title: "Customer Convenience",
    description:
      "Delivering structured support and simplified processes for smooth foreign exchange transactions.",
    bg: "bg-green-50",
    border: "border-green-200",
  },
  {
    icon: <FaShieldAlt className="text-purple-600 text-3xl" />,
    title: "Professional Standards",
    description:
      "Maintaining a compliance-oriented approach aligned with applicable regulations and industry best practices.",
    bg: "bg-purple-50",
    border: "border-purple-200",
  },
];

export default function BusinessPrinciples() {
  return (
    <section className="py-24">

      <div className="text-center mb-16">

        <p className="text-yellow-500 uppercase tracking-[4px] font-semibold">
          Core Values
        </p>

        <h2 className="text-5xl font-bold text-slate-900 mt-4">
          Business Principles
        </h2>

        <p className="text-slate-600 mt-6 max-w-3xl mx-auto leading-8">
          Our organisation operates on strong principles that ensure
          professional service, customer confidence and regulatory
          compliance in every transaction.
        </p>

      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">

        {principles.map((item, index) => (

          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{
              y: -10,
              scale: 1.02,
            }}
            transition={{
              duration: 0.5,
              delay: index * 0.15,
            }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl shadow-lg hover:shadow-2xl border border-slate-100 overflow-hidden"
          >

            <div className="h-2 bg-gradient-to-r from-blue-900 to-yellow-400"></div>

            <div className="p-8">

              <div
                className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 ${item.bg} ${item.border} border`}
              >
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                {item.title}
              </h3>

              <p className="text-slate-600 leading-8">
                {item.description}
              </p>

            </div>

          </motion.div>

        ))}

      </div>

    </section>
  );
}
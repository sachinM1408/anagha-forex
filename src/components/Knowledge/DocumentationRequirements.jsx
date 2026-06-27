import { motion } from "framer-motion";
import {
  FaPassport,
  FaPlaneDeparture,
  FaIdCard,
  FaHotel,
  FaCamera,
  FaFileAlt,
  FaCheckCircle,
  FaGlobe,
} from "react-icons/fa";

const documents = [
  {
    icon: <FaPassport />,
    title: "Valid Passport",
    description:
      "Carry your original passport with sufficient validity as required by your destination country.",
  },
  {
    icon: <FaGlobe />,
    title: "Valid Visa",
    description:
      "A valid visa is required wherever applicable before purchasing foreign exchange.",
  },
  {
    icon: <FaPlaneDeparture />,
    title: "Confirmed Air Ticket",
    description:
      "Provide your confirmed return or onward travel ticket as proof of international travel.",
  },
  {
    icon: <FaHotel />,
    title: "Accommodation Details",
    description:
      "Hotel booking confirmation or proof of accommodation may be required for certain destinations.",
  },
  {
    icon: <FaIdCard />,
    title: "PAN Card",
    description:
      "PAN Card is mandatory for foreign exchange transactions as per RBI regulations.",
  },
  {
    icon: <FaCamera />,
    title: "Passport Photograph",
    description:
      "Recent passport-size photographs may be requested depending on the travel purpose.",
  },
  {
    icon: <FaFileAlt />,
    title: "Supporting Documents",
    description:
      "Additional documents may be required based on your travel category such as employment, education, medical or tourism.",
  },
  {
    icon: <FaCheckCircle />,
    title: "Completed Application",
    description:
      "Submit all required forms along with accurate travel information to ensure quick processing.",
  },
];

export default function DocumentationRequirements() {
  return (
    <section
      id="documentation"
      className="bg-slate-950 py-24 px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="text-yellow-400 font-semibold uppercase tracking-widest">
            Documentation Guide
          </span>

          <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-white">
            Documentation Requirements for
            <span className="text-yellow-400">
              {" "}
              Individuals Travelling Abroad
            </span>
          </h2>

          <p className="mt-6 text-lg text-slate-400 leading-relaxed">
            Before purchasing foreign exchange, travelers are required to
            submit specific documents in accordance with RBI guidelines.
            Keeping these documents ready helps ensure a smooth and hassle-free
            transaction.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {documents.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -8,
              }}
              className="group bg-slate-900 border border-slate-800 rounded-2xl p-8 transition-all duration-300 hover:border-yellow-400 hover:shadow-2xl hover:shadow-yellow-400/10"
            >
              <div className="w-16 h-16 rounded-xl bg-yellow-400/10 flex items-center justify-center text-yellow-400 text-3xl mb-6 group-hover:bg-yellow-400 group-hover:text-slate-900 transition-all duration-300">
                {item.icon}
              </div>

              <h3 className="text-xl font-semibold text-white mb-4">
                {item.title}
              </h3>

              <p className="text-slate-400 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-16 rounded-2xl border border-yellow-400/30 bg-yellow-400/10 p-8"
        >
          <div className="flex items-start gap-4">
            <FaCheckCircle className="text-yellow-400 text-2xl mt-1 flex-shrink-0" />

            <div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Before You Visit Our Branch
              </h3>

              <p className="text-slate-300 leading-relaxed">
                Please carry all original documents along with photocopies
                wherever applicable. Depending on your travel purpose, our team
                may request additional supporting documents as per RBI
                regulations and internal compliance requirements.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
import { motion } from "framer-motion";
import { FaEye, FaBullseye } from "react-icons/fa";
export default function VisionMission() {
  return (
    <motion.div
          whileHover={{ y: -10 }}
          className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100"
        >

          <div className="h-2 bg-gradient-to-r from-blue-900 to-yellow-400"></div>

          <div className="p-8">

            <div className="w-20 h-20 rounded-full bg-yellow-50 flex items-center justify-center mb-6">
              <FaEye className="text-yellow-500 text-4xl" />
            </div>

            <h3 className="text-3xl font-bold text-slate-900 mb-8">
              Vision & Mission
            </h3>

            {/* Vision */}

            <div className="border border-yellow-200 rounded-3xl p-6 mb-6 bg-yellow-50/30">

              <FaEye className="text-yellow-500 text-3xl mb-4" />

              <h4 className="text-2xl font-bold text-slate-900 mb-3">
                Our Vision
              </h4>

              <p className="text-slate-600 leading-relaxed">
                To establish Anagha Forex as a trusted and reliable
                foreign exchange service provider known for
                professionalism, transparency and customer focus.
              </p>

            </div>

            {/* Mission */}

            <div className="border border-blue-200 rounded-3xl p-6 bg-blue-50/30">

              <FaBullseye className="text-blue-700 text-3xl mb-4" />

              <h4 className="text-2xl font-bold text-slate-900 mb-3">
                Our Mission
              </h4>

              <p className="text-slate-600 leading-relaxed">
                To provide structured and compliant foreign exchange
                services supporting travel, education and business
                requirements with efficiency and integrity.
              </p>

            </div>

          </div>

        </motion.div>
  );
}
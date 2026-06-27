import { motion } from "framer-motion";
import {
  FaBriefcase,
  FaShieldAlt,
  FaComments,
  FaClock,
  FaUserTie,
} from "react-icons/fa";

export default function OurApproach() {
  return (
     <motion.div
          whileHover={{ y: -10 }}
          className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100"
        >

          <div className="h-2 bg-gradient-to-r from-yellow-400 to-blue-900"></div>

          <div className="p-8">

            <div className="w-20 h-20 rounded-full bg-yellow-50 flex items-center justify-center mb-6">
              <FaBriefcase className="text-yellow-500 text-4xl" />
            </div>

            <h3 className="text-3xl font-bold text-slate-900 mb-8">
              Our Approach
            </h3>

            <p className="text-slate-600 leading-relaxed mb-8">
              Foreign exchange services require trust, compliance
              and attention to detail. We simplify forex procedures
              and support customers throughout the transaction process.
            </p>

            <div className="space-y-4">

              <div className="bg-white border rounded-2xl p-4 flex items-center gap-4 shadow-sm">

                <FaShieldAlt className="text-yellow-500 text-2xl" />

                <span className="font-medium">
                  Responsible Service Delivery
                </span>

              </div>

              <div className="bg-white border rounded-2xl p-4 flex items-center gap-4 shadow-sm">

                <FaComments className="text-yellow-500 text-2xl" />

                <span className="font-medium">
                  Transparent Communication
                </span>

              </div>

              <div className="bg-white border rounded-2xl p-4 flex items-center gap-4 shadow-sm">

                <FaClock className="text-yellow-500 text-2xl" />

                <span className="font-medium">
                  Timely Processing
                </span>

              </div>

              <div className="bg-white border rounded-2xl p-4 flex items-center gap-4 shadow-sm">

                <FaUserTie className="text-yellow-500 text-2xl" />

                <span className="font-medium">
                  Customer Oriented Approach
                </span>

              </div>

            </div>

          </div>

        </motion.div>
  );
}
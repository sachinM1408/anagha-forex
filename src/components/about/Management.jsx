import { motion } from "framer-motion";
import {
  FaUserTie,
  FaCheckCircle,
  FaChartLine,
  FaShieldAlt,
  FaUsers,
  FaHandshake,
} from "react-icons/fa";

// import director image
import Director from "../../assets/images/owner.png"; 

export default function Management() {
  return (
    <section className="py-24 bg-gradient-to-b from-white via-slate-50 to-white">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .7 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >

          <p className="uppercase tracking-[4px] text-yellow-500 font-semibold">
            Leadership
          </p>

          <h2 className="text-5xl lg:text-6xl font-bold text-slate-900 mt-4">
            Our
            <span className="text-yellow-500"> Management</span>
          </h2>

          <p className="text-slate-600 text-xl max-w-3xl mx-auto mt-8 leading-relaxed">
            Guided by experienced leadership focused on customer trust,
            compliance and responsible foreign exchange services.
          </p>

        </motion.div>

        {/* Card */}

        <motion.div
          initial={{ opacity:0, y:40 }}
          whileInView={{ opacity:1, y:0 }}
          transition={{ duration:.8 }}
          viewport={{ once:true }}
          className="bg-white rounded-[40px] shadow-2xl border border-slate-200 overflow-hidden"
        >

          <div className="grid lg:grid-cols-3">

            {/* LEFT */}

            <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white p-12 flex flex-col items-center">
               <img
                src={Director}
                alt="Director"
                className="w-64 h-64 object-cover rounded-full border-8 border-yellow-400 shadow-2xl"
              />

              <h3 className="text-4xl font-bold mt-8 text-center">
                Mr. Giri Prasad
              </h3>

              <p className="text-yellow-400 text-xl mt-3 font-semibold">
                Director
              </p>

              <div className="mt-8 bg-yellow-400 text-slate-900 px-8 py-3 rounded-full font-bold">
                Leadership Team
              </div>

            </div>

            {/* RIGHT */}

            <div className="lg:col-span-2 p-12">

              <h3 className="text-4xl font-bold text-slate-900 mb-8">
                Professional Profile
              </h3>

              <p className="text-slate-600 leading-9 text-lg">
                Ms. Director Name brings valuable professional experience
                in financial services, compliance, customer relationship
                management and operational oversight.
              </p>

              <p className="text-slate-600 leading-9 text-lg mt-6">
                With a strong understanding of regulatory requirements
                and customer-centric service, she contributes towards
                the organisation's commitment to responsible,
                transparent and efficient foreign exchange solutions.
              </p>

              {/* Expertise */}

              <div className="mt-12">

                <h4 className="text-3xl font-bold text-slate-900 mb-8">
                  Key Expertise
                </h4>

                <div className="grid md:grid-cols-2 gap-5">

                  <div className="flex items-center gap-4 bg-slate-50 rounded-2xl p-5 border">
                    <FaChartLine className="text-yellow-500 text-2xl" />
                    <span className="font-medium">
                      Financial Services
                    </span>
                  </div>

                  <div className="flex items-center gap-4 bg-slate-50 rounded-2xl p-5 border">
                    <FaShieldAlt className="text-yellow-500 text-2xl" />
                    <span className="font-medium">
                      Regulatory Compliance
                    </span>
                  </div>

                  <div className="flex items-center gap-4 bg-slate-50 rounded-2xl p-5 border">
                    <FaUsers className="text-yellow-500 text-2xl" />
                    <span className="font-medium">
                      Customer Relationship
                    </span>
                  </div>

                  <div className="flex items-center gap-4 bg-slate-50 rounded-2xl p-5 border">
                    <FaHandshake className="text-yellow-500 text-2xl" />
                    <span className="font-medium">
                      Strategic Planning
                    </span>
                  </div>

                  <div className="flex items-center gap-4 bg-slate-50 rounded-2xl p-5 border md:col-span-2">
                    <FaCheckCircle className="text-yellow-500 text-2xl" />
                    <span className="font-medium">
                      Risk Awareness & Operational Excellence
                    </span>
                  </div>

                </div>

              </div>

              {/* Quote */}

              <div className="mt-12 border-l-4 border-yellow-400 pl-6">

                <p className="italic text-slate-600 text-lg leading-8">
                  "Leadership is about building trust through integrity,
                  professionalism and customer-focused financial services."
                </p>

              </div>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}
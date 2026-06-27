import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaClock,
  FaHeadset,
} from "react-icons/fa";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Remove error while typing
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name.";
    } else if (formData.name.trim().length < 3) {
      newErrors.name = "Name should contain at least 3 characters.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email.";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
    ) {
      newErrors.email = "Please enter a valid email.";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Please enter the subject.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please enter your message.";
    } else if (formData.message.trim().length < 10) {
      newErrors.message =
        "Message should contain at least 10 characters.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    console.log(formData);

    alert("Message sent successfully!");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

    setErrors({});
  };

  return (
    <div className="bg-gray-50">

      {/* Hero */}
      <section className="py-16 px-6 lg:px-20">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-14">

            <h1 className="text-5xl font-bold text-slate-900">
              Contact Us
            </h1>

            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              We'd love to hear from you. Contact our team for Foreign
              Exchange, Travel Cards, Outward Remittance, and other
              forex-related services.
            </p>

          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Contact Details */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >

            <div className="bg-white rounded-2xl shadow-lg p-8 h-full">

              <h2 className="text-3xl font-bold text-slate-900 mb-8">
                Get in Touch
              </h2>

              <div className="space-y-8">

                <div className="flex gap-5">

                  <div className="bg-blue-900 h-14 w-14 rounded-full flex justify-center items-center text-white">
                    <FaPhoneAlt />
                  </div>

                  <div>

                    <h4 className="font-semibold text-lg">
                      Phone
                    </h4>

                    <p className="text-gray-600">
                      +91 98765 43210
                    </p>

                  </div>

                </div>

                <div className="flex gap-5">

                  <div className="bg-yellow-500 h-14 w-14 rounded-full flex justify-center items-center text-white">
                    <FaEnvelope />
                  </div>

                  <div>

                    <h4 className="font-semibold text-lg">
                      Email
                    </h4>

                    <p className="text-gray-600">
                      support@anaghaforex.com
                    </p>

                  </div>

                </div>

                <div className="flex gap-5">

                  <div className="bg-green-600 h-14 w-14 rounded-full flex justify-center items-center text-white">
                    <FaMapMarkerAlt />
                  </div>

                  <div>

                    <h4 className="font-semibold text-lg">
                      Office
                    </h4>

                    <p className="text-gray-600 leading-7">
                      Anagha Forex Pvt. Ltd.
                      <br />
                      Hyderabad
                      <br />
                      Telangana
                      <br />
                      India
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </motion.div>

          {/* Contact Form */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >

            <div className="bg-white rounded-2xl shadow-lg p-8">

              <h2 className="text-3xl font-bold mb-8">
                Send a Message
              </h2>

              <form onSubmit={handleSubmit}>

                <div className="mb-5">
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full border rounded-lg p-3 ${
                      errors.name
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                  />

                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="mb-5">
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full border rounded-lg p-3 ${
                      errors.email
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                  />

                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="mb-5">
                  <input
                    type="text"
                    name="subject"
                    placeholder="Subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`w-full border rounded-lg p-3 ${
                      errors.subject
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                  />

                  {errors.subject && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div className="mb-6">
                  <textarea
                    rows="6"
                    name="message"
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={handleChange}
                    className={`w-full border rounded-lg p-3 resize-none ${
                      errors.message
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                  />

                  {errors.message && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="bg-yellow-500 hover:bg-yellow-600 text-white w-full py-3 rounded-lg flex justify-center items-center gap-2 transition"
                >
                  <FaPaperPlane />
                  Send Message
                </button>

              </form>

            </div>

          </motion.div>

        </div>

      </section>

      {/* ===== PART 2 STARTS HERE ===== */}
              {/* Office Information */}
      <section className="py-16 px-6 lg:px-20 bg-white">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >

          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900">
              Visit Our Office
            </h2>

            <p className="text-gray-600 mt-4 max-w-3xl mx-auto">
              Visit our office for personalized assistance with Foreign Exchange,
              Travel Cards, Currency Exchange, and International Money Transfer
              services.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">

            {/* Address */}
            <div className="bg-gray-50 rounded-2xl shadow-lg p-8 text-center hover:-translate-y-2 transition duration-300">

              <div className="w-16 h-16 mx-auto rounded-full bg-blue-900 flex items-center justify-center text-white mb-5">
                <FaMapMarkerAlt size={26} />
              </div>

              <h3 className="text-2xl font-semibold mb-4">
                Office Address
              </h3>

              <p className="text-gray-600 leading-7">
                Anagha Forex Pvt. Ltd.
                <br />
                Hyderabad
                <br />
                Telangana - 500001
                <br />
                India
              </p>

            </div>

            {/* Working Hours */}
            <div className="bg-gray-50 rounded-2xl shadow-lg p-8 text-center hover:-translate-y-2 transition duration-300">

              <div className="w-16 h-16 mx-auto rounded-full bg-yellow-500 flex items-center justify-center text-white mb-5">
                <FaClock size={26} />
              </div>

              <h3 className="text-2xl font-semibold mb-4">
                Working Hours
              </h3>

              <div className="space-y-3 text-gray-600">

                <div>
                  <p className="font-semibold">
                    Monday - Friday
                  </p>
                  <p>9:30 AM - 6:30 PM</p>
                </div>

                <hr />

                <div>
                  <p className="font-semibold">
                    Saturday
                  </p>
                  <p>9:30 AM - 2:00 PM</p>
                </div>

                <hr />

                <div>
                  <p className="font-semibold">
                    Sunday
                  </p>
                  <p className="text-red-500 font-semibold">
                    Closed
                  </p>
                </div>

              </div>

            </div>

            {/* Support */}
            <div className="bg-gray-50 rounded-2xl shadow-lg p-8 text-center hover:-translate-y-2 transition duration-300">

              <div className="w-16 h-16 mx-auto rounded-full bg-green-600 flex items-center justify-center text-white mb-5">
                <FaHeadset size={26} />
              </div>

              <h3 className="text-2xl font-semibold mb-4">
                Customer Support
              </h3>

              <p className="text-gray-600 leading-7 mb-5">
                Our support team is available during business hours to answer
                all your Forex and travel-related questions.
              </p>

              <div className="space-y-2">

                <p>
                  <strong>Phone:</strong>
                  <br />
                  +91 98765 43210
                </p>

                <p>
                  <strong>Email:</strong>
                  <br />
                  support@anaghaforex.com
                </p>

              </div>

            </div>

          </div>

        </motion.div>

      </section>

      {/* Google Map */}
      <section className="px-6 lg:px-20 pb-16 bg-white">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >

          <div className="overflow-hidden rounded-2xl shadow-xl">
                  
          </div>

        </motion.div>

      </section>

      {/* Call To Action */}
      <section className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 text-white py-20 px-6">

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >

          <h2 className="text-4xl font-bold mb-6">
            Ready to Exchange Currency?
          </h2>

          <p className="text-lg text-gray-200 mb-8">
            Visit our nearest branch or contact our team today for secure,
            reliable, and RBI-compliant foreign exchange services.
          </p>

          <button className="bg-yellow-500 hover:bg-yellow-600 px-8 py-4 rounded-lg font-semibold transition">
            Explore Our Services
          </button>

        </motion.div>

      </section>          
    </div>
  );
}
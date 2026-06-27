import { Link } from "react-router-dom";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaWhatsapp,
  FaLinkedin,
  FaFacebookF,
  FaInstagram,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Company */}
          <div>
            <h3 className="text-3xl font-bold">
              <span className="text-white">Anagha</span>{" "}
              <span className="text-yellow-400">Forex</span>
            </h3>

            <p className="mt-4 text-slate-400 leading-relaxed">
              Trusted foreign exchange partner offering currency exchange,
              travel cards, international fund transfers, and travel
              assistance services.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-5">
              Quick Links
            </h4>

            <ul className="space-y-3 text-slate-400">
              <li>
                <Link to="/" className="hover:text-yellow-400 transition">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/about" className="hover:text-yellow-400 transition">
                  About Us
                </Link>
              </li>

              <li>
                <Link
                  to="/services"
                  className="hover:text-yellow-400 transition"
                >
                  Services
                </Link>
              </li>

              <li>
                <Link
                  to="/branches"
                  className="hover:text-yellow-400 transition"
                >
                  Branches
                </Link>
              </li>

              <li>
                <Link
                  to="/knowledge"
                  className="hover:text-yellow-400 transition"
                >
                  Knowledge Center
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="hover:text-yellow-400 transition"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-5">
              Our Services
            </h4>

            <ul className="space-y-3 text-slate-400">
              <li>Foreign Currency Exchange</li>
              <li>Forex Travel Cards</li>
              <li>International Money Transfers</li>
              <li>Travel Insurance</li>
              <li>Travel Assistance Services</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-5">
              Contact Us
            </h4>

            <div className="space-y-4 text-slate-400">
              <div className="flex items-center gap-3">
                <FaPhoneAlt />
                <span>+91 814 344 0007</span>
              </div>

              <div className="flex items-center gap-3">
                <FaEnvelope />
                <span>anaghaforex@gmail.com</span>
              </div>

              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="mt-1" />
                <span>Madhapur, Hyderabad</span>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex gap-4 mt-6">
              <a
                href="https://wa.me/918143440007"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center hover:scale-110 transition"
              >
                <FaWhatsapp />
              </a>

              <a
                href="#"
                className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:scale-110 transition"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center hover:scale-110 transition"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center hover:scale-110 transition"
              >
                <FaLinkedin />
              </a>
            </div>
          </div>
        </div>

        {/* Legal Links */}
        <div className="border-t border-slate-800 mt-12 pt-6">
          <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-500">
            <Link
              to="/privacy-policy"
              className="hover:text-yellow-400 transition"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms-conditions"
              className="hover:text-yellow-400 transition"
            >
              Terms & Conditions
            </Link>
          </div>

          <div className="text-center text-slate-500 mt-4">
            © {new Date().getFullYear()} Anagha Forex Pvt. Ltd. All Rights Reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
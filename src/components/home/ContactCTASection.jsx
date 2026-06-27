import {
  FaPhoneAlt,
  FaEnvelope,
  FaWhatsapp,
} from "react-icons/fa";

export default function ContactCTASection() {
  return (
    <section className="py-24 bg-gradient-to-r from-blue-950 via-blue-900 to-slate-900 text-white overflow-hidden">

      <div className="max-w-7xl mx-auto px-6">

        <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-3xl p-12 text-center">

          {/* Badge */}
          <span className="inline-block bg-yellow-400 text-black px-5 py-2 rounded-full text-sm font-semibold">
            Get Expert Forex Assistance
          </span>

          {/* Heading */}
          <h2 className="mt-6 text-5xl font-bold">
            Need Forex Assistance?
          </h2>

          <p className="mt-5 text-xl text-blue-100 max-w-3xl mx-auto">
            Whether you're travelling abroad, sending money overseas,
            paying international tuition fees or managing business
            payments, our forex experts are here to help.
          </p>

          {/* Contact Info */}
          <div className="flex flex-wrap justify-center gap-8 mt-10 text-lg">

            <a
              href="tel:+918143440007"
              className="flex items-center gap-3 hover:text-yellow-400 transition"
            >
              <FaPhoneAlt />
              +91 814 344 0007
            </a>

            <a
              href="mailto:anaghaforex@gmail.com"
              className="flex items-center gap-3 hover:text-yellow-400 transition"
            >
              <FaEnvelope />
              anaghaforex@gmail.com
            </a>

          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-5 mt-10">

            <a
              href="tel:+918143440007"
              className="
                bg-yellow-400
                text-black
                px-8
                py-4
                rounded-xl
                font-bold
                hover:scale-105
                transition-all
              "
            >
              Call Now
            </a>

            <a
              href="https://wa.me/918143440007"
              target="_blank"
              rel="noopener noreferrer"
              className="
                bg-green-500
                text-white
                px-8
                py-4
                rounded-xl
                font-bold
                hover:scale-105
                transition-all
                flex
                items-center
                gap-2
              "
            >
              <FaWhatsapp />
              WhatsApp Us
            </a>

            <a
              href="mailto:anaghaforex@gmail.com"
              className="
                border
                border-white
                px-8
                py-4
                rounded-xl
                font-bold
                hover:bg-white
                hover:text-blue-900
                transition-all
              "
            >
              Send Email
            </a>

          </div>

          {/* Trust Line */}
          <div className="mt-10 text-blue-200 text-sm">
            ✓ Secure Transactions &nbsp;&nbsp; • &nbsp;&nbsp;
            ✓ Best Exchange Rates &nbsp;&nbsp; • &nbsp;&nbsp;
            ✓ Dedicated Customer Support
          </div>

        </div>

      </div>

    </section>
  );
}
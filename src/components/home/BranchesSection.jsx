import {
  FaPhoneAlt,
  FaEnvelope,
  FaWhatsapp,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function BranchesSection() {
  const branches = [
    {
      badge: "Head Office",
      location: "Madhapur, Hyderabad",
      address:
        "1-96/7/2/33 Arunodaya Colony, Hitech City, Madhapur, Hyderabad - 500081",
      landmark:
        "Pillar Number 1760, Opp Vivo Show Room",
      phone1: "04040203368",
      phone2: "+918143440007",
      email: "anaghaforex@gmail.com",
      contact: "Prasad Kamgonda",
      whatsapp: "918143440007",
      maps:
        "https://maps.google.com",
    },
    {
      badge: "Branch Office",
      location: "Gachibowli, Hyderabad",
      address:
        "Shop No - 4, #1-26/2/1, Kondapur to Gachibowli Road, Opp. Gachibowli Inox, Beside Tata Motors, Gachibowli, Hyderabad - 500032",
      landmark:
        "Opp. Gachibowli Inox, Beside Tata Motors",
      phone1: "+918121041051",
      phone2: "",
      email: "anaghaforex@gmail.com",
      contact: "Prasad Kamgonda",
      whatsapp: "918121041051",
      maps:
        "https://maps.google.com",
    },
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center">
          <span className="inline-block bg-blue-100 text-blue-700 px-5 py-2 rounded-full text-sm font-semibold">
            Our Locations
          </span>

          <h2 className="mt-6 text-5xl font-bold text-slate-900">
            Visit Our Branches
          </h2>

          <p className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">
            Serving customers across Hyderabad with trusted foreign
            exchange services, travel solutions and international
            remittances.
          </p>
        </div>

        {/* Branch Cards */}
        <div className="grid lg:grid-cols-2 gap-10 mt-16">

          {branches.map((branch, index) => (
            <div
              key={index}
              className="
                bg-white
                rounded-3xl
                p-8
                shadow-lg
                border
                border-slate-100
                hover:shadow-2xl
                hover:-translate-y-2
                transition-all
                duration-500
              "
            >

              {/* Badge */}
              <span className="inline-block bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full text-sm font-semibold">
                {branch.badge}
              </span>

              {/* Branch Name */}
              <h3 className="mt-5 text-3xl font-bold text-slate-900">
                📍 {branch.location}
              </h3>

              {/* Address */}
              <div className="mt-6 space-y-5">

                <div>
                  <h4 className="font-semibold text-slate-900">
                    Address
                  </h4>

                  <p className="text-slate-600 mt-1 leading-relaxed">
                    {branch.address}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-slate-900">
                    Landmark
                  </h4>

                  <p className="text-slate-600 mt-1">
                    {branch.landmark}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-slate-900">
                    Contact Person
                  </h4>

                  <p className="text-slate-600 mt-1">
                    {branch.contact}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-slate-900">
                    Contact Number
                  </h4>

                  <p className="text-slate-600">
                    {branch.phone2 || branch.phone1}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-slate-900">
                    Email
                  </h4>

                  <p className="text-slate-600">
                    {branch.email}
                  </p>
                </div>

              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 mt-8">

                {/* Call */}
                <a
                  href={`tel:${branch.phone2 || branch.phone1}`}
                  title="Call"
                  className="
                    w-12 h-12
                    rounded-full
                    bg-blue-900
                    text-white
                    flex
                    items-center
                    justify-center
                    hover:bg-blue-700
                    hover:scale-110
                    transition-all
                  "
                >
                  <FaPhoneAlt />
                </a>

                {/* Email */}
                <a
                  href={`mailto:${branch.email}`}
                  title="Email"
                  className="
                    w-12 h-12
                    rounded-full
                    bg-red-500
                    text-white
                    flex
                    items-center
                    justify-center
                    hover:bg-red-600
                    hover:scale-110
                    transition-all
                  "
                >
                  <FaEnvelope />
                </a>

                {/* WhatsApp */}
                <a
                  href={`https://wa.me/${branch.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="WhatsApp"
                  className="
                    w-12 h-12
                    rounded-full
                    bg-green-500
                    text-white
                    flex
                    items-center
                    justify-center
                    hover:bg-green-600
                    hover:scale-110
                    transition-all
                  "
                >
                  <FaWhatsapp />
                </a>

                {/* Maps */}
                <a
                  href={branch.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Directions"
                  className="
                    w-12 h-12
                    rounded-full
                    bg-slate-800
                    text-white
                    flex
                    items-center
                    justify-center
                    hover:bg-black
                    hover:scale-110
                    transition-all
                  "
                >
                  <FaMapMarkerAlt />
                </a>

              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
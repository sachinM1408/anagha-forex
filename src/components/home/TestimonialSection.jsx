import { FaStar } from "react-icons/fa";

export default function TestimonialSection() {
  const testimonials = [
    {
      name: "Student Customer",
      role: "International Education",
      review:
        "The remittance process was seamless and the exchange rates were highly competitive. Excellent customer support throughout.",
    },
    {
      name: "Frequent Traveler",
      role: "Travel Card Services",
      review:
        "Travel cards were issued quickly and worked flawlessly during my international trip. Highly recommended.",
    },
    {
      name: "Business Client",
      role: "International Payments",
      review:
        "Professional team, transparent pricing and fast international fund transfers. A trusted forex partner.",
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-white to-yellow-50">

      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center">

          <span className="inline-block bg-yellow-100 text-yellow-700 px-5 py-2 rounded-full text-sm font-semibold">
            Testimonials
          </span>

          <h2 className="mt-6 text-5xl font-bold text-slate-900">
            What Our Customers Say
          </h2>

          <p className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">
            Trusted by travelers, students and businesses for reliable
            foreign exchange and international payment solutions.
          </p>

        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">

          {testimonials.map((item, index) => (
            <div
              key={index}
              className="
                bg-white
                p-8
                rounded-3xl
                shadow-lg
                border
                border-slate-100
                hover:-translate-y-3
                hover:shadow-2xl
                transition-all
                duration-500
              "
            >

              {/* Stars */}
              <div className="flex gap-1 text-yellow-400 mb-5">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>

              {/* Review */}
              <p className="text-slate-600 leading-relaxed">
                "{item.review}"
              </p>

              {/* User */}
              <div className="mt-6 border-t pt-5">

                <h4 className="font-bold text-slate-900">
                  {item.name}
                </h4>

                <p className="text-sm text-slate-500">
                  {item.role}
                </p>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}
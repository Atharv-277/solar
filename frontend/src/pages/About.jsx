import { Link } from "react-router-dom";
import solarImage from "../assets/solar.jpg";

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-24">

      {/* HEADER */}
      <section className="text-center max-w-3xl mx-auto mb-24">
        <p className="text-green-600 font-semibold uppercase tracking-wide">
          About Us
        </p>

        <h1 className="mt-4 text-4xl md:text-5xl font-extrabold text-gray-900">
          Building a Sustainable <br /> Energy-Driven Future
        </h1>

        <p className="mt-6 text-gray-600 text-lg leading-relaxed">
          We are committed to accelerating the global transition to clean,
          renewable energy by delivering reliable solar products and expert
          services tailored for homes and businesses.
        </p>
      </section>

      {/* MISSION + IMAGE */}
      <section className="grid md:grid-cols-2 gap-16 items-center mb-32">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">
            Our Mission
          </h2>

          <p className="mt-4 text-gray-600 leading-relaxed">
            Our mission is to make solar energy accessible, affordable,
            and dependable. We focus on innovative technology, superior
            craftsmanship, and long-term customer value.
          </p>

          <p className="mt-4 text-gray-600 leading-relaxed">
            From system design to installation and ongoing support,
            we ensure every solution delivers maximum efficiency and
            lasting performance.
          </p>
        </div>

        <div className="relative">
          {/* Glow */}
          <div className="absolute -top-12 -right-12 w-72 h-72 bg-green-200/40 blur-3xl rounded-full" />

          <img
            src={solarImage}
            alt="Solar energy installation"
            className="relative rounded-3xl shadow-2xl object-cover w-full h-[380px]"
          />
        </div>
      </section>

      {/* VALUES */}
      <section className="mb-32">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-16">
          Our Core Values
        </h2>

        <div className="grid md:grid-cols-3 gap-12">
          {[
            {
              title: "Sustainability",
              desc:
                "We prioritize environmental responsibility in everything we build and deliver.",
            },
            {
              title: "Innovation",
              desc:
                "We continuously adopt cutting-edge technologies to improve efficiency and reliability.",
            },
            {
              title: "Trust & Quality",
              desc:
                "We believe long-term relationships are built on transparency, quality, and performance.",
            },
          ].map((v, i) => (
            <div
              key={i}
              className="bg-white rounded-3xl p-8 text-center
                         border border-gray-100 shadow-sm
                         hover:shadow-xl hover:-translate-y-1
                         transition-all duration-300"
            >
              <h3 className="text-lg font-semibold text-gray-900">
                {v.title}
              </h3>

              <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                {v.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* STATS */}
      <section className="mb-32 bg-gradient-to-r from-green-50 to-emerald-50
                          rounded-3xl py-20">
        <div className="grid md:grid-cols-4 gap-12 text-center">
          {[
            { label: "Installations Completed", value: "5,000+" },
            { label: "Years of Experience", value: "10+" },
            { label: "Customer Satisfaction", value: "98%" },
            { label: "Cities Served", value: "50+" },
          ].map((s, i) => (
            <div key={i}>
              <p className="text-4xl font-extrabold text-green-600">
                {s.value}
              </p>
              <p className="mt-2 text-gray-600 text-sm">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="text-center">
        <h2 className="text-3xl font-bold text-gray-900">
          Ready to Go Solar?
        </h2>

        <p className="mt-4 text-gray-600 max-w-xl mx-auto">
          Explore our products or consult our experts to start your
          journey toward clean, sustainable energy.
        </p>

        <div className="flex justify-center gap-6 mt-10">
          <Link
            to="/products"
            className="px-8 py-3 rounded-xl font-semibold
                       bg-gradient-to-r from-green-500 to-green-600
                       text-white shadow-lg shadow-green-500/30
                       hover:shadow-xl hover:shadow-green-500/40
                       hover:-translate-y-[1px]
                       transition-all"
          >
            View Products
          </Link>

          <Link
            to="/services"
            className="px-8 py-3 rounded-xl font-semibold
                       border border-gray-300 text-gray-700
                       hover:bg-gray-100 transition"
          >
            Our Services
          </Link>
        </div>
      </section>

    </div>
  );
}

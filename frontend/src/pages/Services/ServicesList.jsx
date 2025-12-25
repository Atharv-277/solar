import { Link } from "react-router-dom";

export default function ServicesList() {
  const services = [
    {
      title: "Solar Installation",
      desc: "End-to-end residential and commercial solar installation handled by certified professionals.",
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 3h18M9 3v18m6-18v18"
        />
      ),
    },
    {
      title: "Energy Consultation",
      desc: "Personalized energy audits and system sizing to maximize savings and efficiency.",
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-10v10"
        />
      ),
    },
    {
      title: "Maintenance & Support",
      desc: "Regular system health checks, performance monitoring, and on-demand support.",
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 6v6l4 2"
        />
      ),
    },
    {
      title: "Battery Integration",
      desc: "Seamless integration of battery storage systems for uninterrupted power supply.",
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M5 7h14v10H5z"
        />
      ),
    },
    {
      title: "Commercial Solutions",
      desc: "Scalable solar solutions designed for factories, offices, and large facilities.",
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 21h18M9 8h6M10 12h4"
        />
      ),
    },
    {
      title: "Monitoring & Analytics",
      desc: "Real-time energy monitoring dashboards with insights and performance reports.",
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4 6h16M4 10h16M4 14h10"
        />
      ),
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-24">

      {/* HEADER */}
      <div className="text-center mb-20">
        <p className="text-green-600 font-semibold uppercase tracking-wide">
          What We Do
        </p>
        <h1 className="mt-3 text-4xl md:text-5xl font-extrabold text-gray-900">
          Our Services
        </h1>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-lg">
          Comprehensive solar services designed to support you from planning
          to installation and long-term maintenance.
        </p>
      </div>

      {/* SERVICES GRID */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
        {services.map((service, i) => (
          <div
            key={i}
            className="group bg-white rounded-3xl p-8
                       border border-gray-100
                       shadow-sm hover:shadow-2xl
                       hover:-translate-y-1
                       transition-all duration-300"
          >
            <div
              className="w-14 h-14 mb-6 rounded-2xl bg-green-100
                         flex items-center justify-center
                         group-hover:bg-green-200 transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-7 h-7 text-green-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {service.icon}
              </svg>
            </div>

            <h3 className="text-lg font-semibold text-gray-900">
              {service.title}
            </h3>

            <p className="mt-3 text-sm text-gray-600 leading-relaxed">
              {service.desc}
            </p>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="text-center mt-20">
        <Link to="/products">
          <button
            className="px-9 py-3 rounded-xl font-semibold
                       bg-gradient-to-r from-green-500 to-green-600
                       text-white shadow-lg shadow-green-500/30
                       hover:shadow-xl hover:shadow-green-500/40
                       hover:-translate-y-[1px]
                       transition-all"
          >
            View Solar Products
          </button>
        </Link>
      </div>
    </div>
  );
}

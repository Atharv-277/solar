import solarImage from "../../assets/solar.jpg";
import { Link } from "react-router-dom";

export default function ProductList() {
  const categories = [
    "All Items",
    "Solar Panels",
    "Inverters",
    "Batteries",
    "Accessories",
  ];

  const products = [
    {
      id: 1,
      tag: "Panel",
      name: "Solar Panel X500",
      desc: "High-efficiency monocrystalline panel designed for low-light.",
      price: "$250.00",
      badge: false,
    },
    {
      id: 2,
      tag: "Inverter",
      name: "EcoHybrid Inverter",
      desc: "Smart grid-ready inverter with built-in Wi-Fi monitoring.",
      price: "$1,200.00",
      badge: false,
    },
    {
      id: 3,
      tag: "Battery",
      name: "PowerWall Reserve",
      desc: "10kWh residential lithium storage unit for whole-home backup.",
      price: "$8,500.00",
      badge: false,
    },
    {
      id: 4,
      tag: "Panel",
      name: "MonoPanel Pro Black",
      desc: "Premium black-on-black aesthetic for seamless roof integration.",
      price: "$299.00",
      badge: "BESTSELLER",
    },
    {
      id: 5,
      tag: "Accessory",
      name: "SmartGrid Monitor",
      desc: "Real-time energy tracking dashboard with mobile alerts.",
      price: "$150.00",
      badge: false,
    },
    {
      id: 6,
      tag: "Kit",
      name: "GoSolar Camping Kit",
      desc: "Foldable, lightweight solar solution for off-grid adventures.",
      price: "$450.00",
      badge: false,
    },
    {
      id: 7,
      tag: "Commercial",
      name: "CommArray 50kW",
      desc: "Large-scale energy solution for business and industrial use.",
      price: "$12,000.00",
      badge: false,
    },
    {
      id: 8,
      tag: "Accessory",
      name: "RoofMount Set",
      desc: "Durable aluminum brackets compatible with all standard tiles.",
      price: "$85.00",
      badge: false,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      {/* HEADER */}
      <div className="text-center mb-14">
        <p className="text-green-600 font-semibold uppercase tracking-wide">
          Our Products
        </p>
        <h1 className="mt-3 text-4xl md:text-5xl font-extrabold text-gray-900">
          Smart Solar Solutions
        </h1>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-lg">
          Premium solar panels, inverters, batteries, and accessories built for
          performance, durability, and a sustainable future.
        </p>
      </div>

      {/* CATEGORIES */}
      <div className="flex flex-wrap justify-center gap-4 mb-16">
        {categories.map((cat, i) => (
          <button
            key={i}
            className={`px-5 py-2 rounded-full text-sm font-medium transition
              ${
                i === 0
                  ? "bg-green-600 text-white shadow"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* PRODUCT GRID */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {products.map((p) => (
          <div
            key={p.id}
            className="group bg-white rounded-3xl overflow-hidden
                       border border-gray-100
                       shadow-sm hover:shadow-xl
                       transition-all duration-300
                       hover:-translate-y-1"
          >
            {/* IMAGE */}
            <div className="relative overflow-hidden">
              <img
                src={solarImage}
                alt={p.name}
                className="w-full h-48 object-cover
                           group-hover:scale-105
                           transition-transform duration-500"
              />

              <span className="absolute top-3 left-3 bg-black/80 text-white text-xs px-3 py-1 rounded-full">
                {p.tag}
              </span>

              {p.badge && (
                <span className="absolute top-3 right-3 bg-green-500 text-white text-xs px-3 py-1 rounded-full shadow">
                  {p.badge}
                </span>
              )}
            </div>

            {/* CONTENT */}
            <div className="p-6">
              <h3 className="font-semibold text-lg text-gray-900">
                {p.name}
              </h3>

              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                {p.desc}
              </p>

              <div className="mt-6 flex items-center justify-between">
                <span className="text-lg font-bold text-gray-900">
                  {p.price}
                </span>

                <Link
                  to={`/product/${p.id}`}
                  className="px-4 py-2 text-sm font-semibold
                             text-green-600 border border-green-600
                             rounded-lg
                             hover:bg-green-600 hover:text-white
                             transition"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* PAGINATION */}
      <div className="mt-20 flex justify-center gap-2 text-sm">
        <button className="px-3 py-2 rounded-lg border hover:bg-gray-100">
          ‹
        </button>
        <button className="px-4 py-2 rounded-lg bg-green-600 text-white shadow">
          1
        </button>
        <button className="px-4 py-2 rounded-lg border hover:bg-gray-100">
          2
        </button>
        <button className="px-4 py-2 rounded-lg border hover:bg-gray-100">
          3
        </button>
        <span className="px-3 py-2 text-gray-400">…</span>
        <button className="px-4 py-2 rounded-lg border hover:bg-gray-100">
          8
        </button>
        <button className="px-3 py-2 rounded-lg border hover:bg-gray-100">
          ›
        </button>
      </div>
    </div>
  );
}

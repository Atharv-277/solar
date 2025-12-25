import { Link } from "react-router-dom";
import solarImage from "../assets/solar.jpg";

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-6">
      {/* HERO SECTION */}
      <section className="grid md:grid-cols-2 gap-12 items-center py-20">
        
        {/* LEFT CONTENT */}
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            Power Your <br />
            Future with{" "}
            <span className="text-green-500">Clean Solar Energy</span>
          </h1>

          <p className="mt-6 text-gray-600 text-lg max-w-xl">
            Reduce your electricity bills and secure reliable power with our
            premium solar panels, inverters, and battery systems designed for
            modern homes.
          </p>

          <div className="flex gap-4 mt-8">
            <Link
              to="/login"
              className="px-6 py-3 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 transition"
            >
              Login
            </Link>

            <Link
              to="/about"
              className="px-6 py-3 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-100 transition"
            >
              Learn More
            </Link>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center">
          <div className="relative w-full max-w-lg">
            <img
              src={solarImage}
              alt="Solar powered home"
              className="w-full h-[380px] object-cover rounded-2xl shadow-xl"
            />
          </div>
        </div>
      </section>
      {/* FEATURES SECTION */}
<section className="py-20">
  <div className="grid md:grid-cols-3 gap-12 text-center">

    {/* Feature 1 */}
    <div>
      <div className="mx-auto mb-5 w-12 h-12 flex items-center justify-center rounded-xl bg-green-100">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6 text-green-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 3v18m9-9H3"
          />
        </svg>
      </div>

      <h3 className="text-lg font-semibold text-gray-900">
        Eco-Friendly Energy
      </h3>

      <p className="mt-3 text-gray-600 text-sm max-w-xs mx-auto">
        Reduce your carbon footprint immediately by switching to clean,
        renewable power sources that protect our planet.
      </p>
    </div>

    {/* Feature 2 */}
    <div>
      <div className="mx-auto mb-5 w-12 h-12 flex items-center justify-center rounded-xl bg-green-100">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6 text-green-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-10v10"
          />
        </svg>
      </div>

      <h3 className="text-lg font-semibold text-gray-900">
        Long-Term Savings
      </h3>

      <p className="mt-3 text-gray-600 text-sm max-w-xs mx-auto">
        See a return on investment within 5–7 years and enjoy significantly
        lower electricity bills for decades.
      </p>
    </div>

    {/* Feature 3 */}
    <div>
      <div className="mx-auto mb-5 w-12 h-12 flex items-center justify-center rounded-xl bg-green-100">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6 text-green-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m5-2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      </div>

      <h3 className="text-lg font-semibold text-gray-900">
        Reliable Technology
      </h3>

      <p className="mt-3 text-gray-600 text-sm max-w-xs mx-auto">
        Our premium panels and batteries come with a 25-year performance
        warranty guaranteed for peace of mind.
      </p>
    </div>

  </div>
</section>
{/* FEATURED PRODUCTS */}
<section className="py-24">
  <div className="text-center mb-14">
    <h2 className="text-3xl font-bold text-gray-900">
      Featured Products
    </h2>
    <p className="mt-3 text-gray-600">
      Top-rated solutions for your energy independence
    </p>
  </div>

  <div className="grid md:grid-cols-3 gap-10">

    {/* Product 1 */}
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="relative">
        <img
          src={solarImage}
          alt="Solar Panel"
          className="w-full h-52 object-cover"
        />
        <span className="absolute top-3 right-3 bg-green-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
          Best Seller
        </span>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-center">
          <span className="text-green-600 text-xs font-semibold uppercase">
            Panel
          </span>
          <span className="font-semibold text-gray-900">$250</span>
        </div>

        <h3 className="mt-2 text-lg font-semibold text-gray-900">
          SolarMax Panel 400W
        </h3>

        <p className="mt-2 text-sm text-gray-600">
          High-efficiency monocrystalline module designed for maximum output.
        </p>

        <Link to="/product/1" className="mt-6 w-full inline-block py-2 border border-gray-200 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-50 transition text-center">
          View Details
        </Link>
      </div>
    </div>

    {/* Product 2 */}
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <img
        src={solarImage}
        alt="Solar Inverter"
        className="w-full h-52 object-cover"
      />

      <div className="p-6">
        <div className="flex justify-between items-center">
          <span className="text-green-600 text-xs font-semibold uppercase">
            Inverter
          </span>
          <span className="font-semibold text-gray-900">$800</span>
        </div>

        <h3 className="mt-2 text-lg font-semibold text-gray-900">
          Hybrid Inverter 5kW
        </h3>

        <p className="mt-2 text-sm text-gray-600">
          Smart grid-ready inverter with built-in Wi-Fi monitoring.
        </p>

        <Link to="/product/2" className="mt-6 w-full inline-block py-2 border border-gray-200 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-50 transition text-center">
          View Details
        </Link>
      </div>
    </div>

    {/* Product 3 */}
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <img
        src={solarImage}
        alt="Solar Battery"
        className="w-full h-52 object-cover"
      />

      <div className="p-6">
        <div className="flex justify-between items-center">
          <span className="text-green-600 text-xs font-semibold uppercase">
            Battery
          </span>
          <span className="font-semibold text-gray-900">$3,500</span>
        </div>

        <h3 className="mt-2 text-lg font-semibold text-gray-900">
          Lithium Battery 10kWh
        </h3>

        <p className="mt-2 text-sm text-gray-600">
          High-capacity energy storage solution to keep your home powered.
        </p>

        <Link to="/product/3" className="mt-6 w-full inline-block py-2 border border-gray-200 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-50 transition text-center">
          View Details
        </Link>
      </div>
    </div>

  </div>

  <div className="text-center mt-14">
  <Link to="/products">
    <button className="px-8 py-3 bg-green-100 text-green-700 rounded-lg font-semibold hover:bg-green-200 transition">
      View All Products
    </button>
  </Link>
</div>
{/* SERVICES SECTION */}
<section className="py-28 bg-gradient-to-b from-white to-green-50/40">
  <div className="text-center mb-16">
    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
      Our Services
    </h2>
    <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
      End-to-end solar solutions backed by expert installation,
      monitoring, and long-term support.
    </p>
  </div>

  <div className="grid md:grid-cols-3 gap-12">
    
    {/* Service 1 */}
    <div className="group bg-white rounded-3xl p-8 border border-gray-100
                    shadow-sm hover:shadow-xl hover:-translate-y-1
                    transition-all duration-300">
      <div className="w-14 h-14 mb-6 rounded-2xl bg-green-100
                      flex items-center justify-center
                      group-hover:bg-green-200 transition">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-7 h-7 text-green-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 3h18M9 3v18m6-18v18"
          />
        </svg>
      </div>

      <h3 className="text-lg font-semibold text-gray-900">
        Solar Installation
      </h3>

      <p className="mt-3 text-sm text-gray-600 leading-relaxed">
        Professional on-site installation ensuring maximum efficiency,
        safety, and long-term performance.
      </p>
    </div>

    {/* Service 2 */}
    <div className="group bg-white rounded-3xl p-8 border border-gray-100
                    shadow-sm hover:shadow-xl hover:-translate-y-1
                    transition-all duration-300">
      <div className="w-14 h-14 mb-6 rounded-2xl bg-green-100
                      flex items-center justify-center
                      group-hover:bg-green-200 transition">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-7 h-7 text-green-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-10v10"
          />
        </svg>
      </div>

      <h3 className="text-lg font-semibold text-gray-900">
        Energy Consultation
      </h3>

      <p className="mt-3 text-sm text-gray-600 leading-relaxed">
        Personalized energy audits and system recommendations tailored
        to your consumption needs.
      </p>
    </div>

    {/* Service 3 */}
    <div className="group bg-white rounded-3xl p-8 border border-gray-100
                    shadow-sm hover:shadow-xl hover:-translate-y-1
                    transition-all duration-300">
      <div className="w-14 h-14 mb-6 rounded-2xl bg-green-100
                      flex items-center justify-center
                      group-hover:bg-green-200 transition">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-7 h-7 text-green-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 6v6l4 2"
          />
        </svg>
      </div>

      <h3 className="text-lg font-semibold text-gray-900">
        Maintenance & Support
      </h3>

      <p className="mt-3 text-sm text-gray-600 leading-relaxed">
        Ongoing monitoring, maintenance, and support to keep your system
        running efficiently year-round.
      </p>
    </div>

  </div>

  <div className="text-center mt-16">
    <Link to="/services">
      <button className="px-9 py-3 rounded-xl font-semibold
                         bg-green-600 text-white
                         hover:bg-green-700 transition shadow-lg">
        Explore All Services
      </button>
    </Link>
  </div>
</section>


</section>
{/* FOOTER */}
<footer className="border-t border-gray-100 mt-24">
  <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-12">

    {/* BRAND */}
    <div>
      <div className="flex items-center gap-2 mb-4">
        <div className="w-6 h-6 bg-green-500 rounded-md flex items-center justify-center text-white font-bold">
          S
        </div>
        <h3 className="text-lg font-semibold text-gray-900">
          SolarTech
        </h3>
      </div>

      <p className="text-gray-600 text-sm max-w-xs">
        Empowering homes with sustainable energy solutions for a brighter tomorrow.
      </p>
    </div>

    {/* PRODUCTS */}
    <div>
      <h4 className="font-semibold text-gray-900 mb-4">Products</h4>
      <ul className="space-y-3 text-sm text-gray-600">
        <li>Solar Panels</li>
        <li>Inverters</li>
        <li>Batteries</li>
        <li>Accessories</li>
      </ul>
    </div>

    {/* COMPANY */}
    <div>
      <h4 className="font-semibold text-gray-900 mb-4">Company</h4>
      <ul className="space-y-3 text-sm text-gray-600">
        <li>About Us</li>
        <li>Careers</li>
        <li>Blog</li>
        <li>Contact</li>
      </ul>
    </div>

    {/* SUPPORT */}
    <div>
      <h4 className="font-semibold text-gray-900 mb-4">Support</h4>
      <ul className="space-y-3 text-sm text-gray-600">
        <li>Help Center</li>
        <li>Warranty</li>
        <li>Installation</li>
      </ul>
    </div>
  </div>

  {/* BOTTOM BAR */}
  <div className="border-t border-gray-100">
    <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 gap-4">
      <span>© 2023 SolarTech Inc. All rights reserved.</span>

      <div className="flex gap-6">
        <span className="hover:text-gray-700 cursor-pointer">Privacy Policy</span>
        <span className="hover:text-gray-700 cursor-pointer">Terms of Service</span>
      </div>
    </div>
  </div>
</footer>

    </div>
  );
}

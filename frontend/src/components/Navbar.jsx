import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <nav
        className="max-w-7xl mx-auto px-6 py-4
                   flex items-center justify-between
                   bg-white/80 backdrop-blur-xl
                   border-b border-gray-200
                   shadow-[0_8px_30px_rgba(0,0,0,0.04)]
                   rounded-b-2xl
                   animate-[fadeDown_0.6s_ease-out]"
      >
        {/* LOGO */}
        <Link to="/" className="group flex items-center gap-3">
          <div className="relative">
            <div className="w-3 h-3 bg-green-500 rounded-full" />
            <div
              className="absolute inset-0 bg-green-400/40 blur-md
                         opacity-0 group-hover:opacity-100 transition"
            />
          </div>
          <span
            className="text-xl font-semibold text-gray-900 tracking-tight
                       group-hover:text-green-600 transition"
          >
            Solar
          </span>
        </Link>

        {/* NAV LINKS */}
        <div className="hidden md:flex items-center gap-12 text-gray-700 font-medium">
          {[
            { label: "Home", path: "/" },
            { label: "Products", path: "/products" },
            { label: "Services", path: "/services" },
            { label: "About", path: "/about" },
          ].map((item) => (
            <Link
              key={item.label}
              to={item.path}
              className="relative px-1 py-1
                         transition-all duration-300
                         hover:text-green-600
                         hover:-translate-y-[1px]
                         after:absolute after:left-0 after:-bottom-1
                         after:h-[2px] after:w-0
                         after:bg-gradient-to-r after:from-green-400 after:to-green-600
                         after:transition-all after:duration-300
                         hover:after:w-full"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="flex items-center gap-4">
          <Link
            to="/products"
            className="px-5 py-2.5
                       bg-gradient-to-r from-green-500 to-green-600
                       text-white rounded-xl font-semibold
                       shadow-lg shadow-green-500/30
                       hover:shadow-xl hover:shadow-green-500/40
                       hover:-translate-y-[1px]
                       active:scale-95
                       transition-all duration-300"
          >
            View Products
          </Link>
        </div>
      </nav>

      {/* KEYFRAMES */}
      <style>
        {`
          @keyframes fadeDown {
            from {
              opacity: 0;
              transform: translateY(-12px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </header>
  );
}

import { useNavigate } from "react-router-dom";

export default function ProductDetails() {
  const navigate = useNavigate();

  const product = {
    name: "Solar Panel 550W",
    price: "₹25,000",
    category: "Solar Panel",
    stock: 12,
    rating: 4.6,
    reviews: 128,
    description:
      "High-efficiency 550W mono-crystalline solar panel designed for both residential and commercial installations. Delivers excellent performance even in low-light conditions.",
    image:
      "https://images.unsplash.com/photo-1592833159155-c62df1b65634?q=80&w=800",
    features: [
      "550W high-efficiency output",
      "25-year performance warranty",
      "Weather & corrosion resistant",
      "Ideal for rooftop installations",
    ],
  };

  return (
    <div className="min-h-screen bg-[#F7F9FB] px-6 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">

          {/* IMAGE */}
          <div className="relative">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-[420px] object-cover"
              />
            </div>

            <div
              className={`absolute top-6 left-6 px-4 py-2 rounded-full text-sm font-medium
                ${
                  product.stock > 0
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-600"
                }`}
            >
              {product.stock > 0
                ? `In Stock (${product.stock})`
                : "Out of Stock"}
            </div>
          </div>

          {/* DETAILS */}
          <div className="flex flex-col justify-between">
            <div>
              <p className="text-sm text-green-600 font-semibold uppercase tracking-wide">
                {product.category}
              </p>

              <h1 className="text-4xl font-bold text-gray-900 mt-2">
                {product.name}
              </h1>

              <p className="text-3xl font-extrabold text-gray-900 mt-6">
                {product.price}
              </p>

              <p className="text-gray-600 mt-6">
                {product.description}
              </p>
            </div>

            {/* ACTION */}
            <div className="mt-10 bg-white rounded-2xl shadow-lg p-6 flex items-center gap-6">
              <input
                type="number"
                min="1"
                max={product.stock}
                defaultValue="1"
                className="w-24 border rounded-lg px-3 py-2"
              />

              <button
                disabled={product.stock === 0}
                onClick={() => navigate("/checkout")}
                className={`flex-1 px-8 py-4 rounded-xl font-semibold text-lg transition
                  ${
                    product.stock > 0
                      ? "bg-green-600 text-white hover:bg-green-700"
                      : "bg-gray-300 text-gray-500 cursor-not-allowed"
                  }`}
              >
                Buy Now
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

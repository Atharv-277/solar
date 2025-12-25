import solarImage from "../../assets/solar.jpg";

const dummyProducts = [
  {
    id: 1,
    name: "Solar Panel 5kW",
    category: "Panel",
    price: "₹2,50,000",
    image: "https://via.placeholder.com/100",
  },
  {
    id: 2,
    name: "Solar Panel 3kW",
    category: "Panel",
    price: "₹1,80,000",
    image: "https://via.placeholder.com/100",
  },
  {
    id: 3,
    name: "Hybrid Inverter",
    category: "Inverter",
    price: "₹85,000",
    image: "https://via.placeholder.com/100",
  },
  {
    id: 4,
    name: "On-Grid Inverter",
    category: "Inverter",
    price: "₹65,000",
    image: "https://via.placeholder.com/100",
  },
  {
    id: 5,
    name: "Lithium Battery Pack",
    category: "Battery",
    price: "₹1,20,000",
    image: "https://via.placeholder.com/100",
  },
];

export default function ManageProducts() {
  return (
    <div className="min-h-screen bg-gray-50 px-10 py-16">
      
      {/* HEADER */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-800">
          Manage Products
        </h1>
        <p className="text-gray-500 mt-2">
          View, edit, or remove products from your solar inventory
        </p>
      </div>

      {/* TABLE CARD */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100 text-left text-gray-600 text-sm">
            <tr>
              <th className="p-5">Image</th>
              <th className="p-5">Name</th>
              <th className="p-5">Category</th>
              <th className="p-5">Price</th>
              <th className="p-5">Actions</th>
            </tr>
          </thead>

          <tbody>
            {dummyProducts.map((product) => (
              <tr
                key={product.id}
                className="border-t transition-all duration-300
                           hover:bg-gray-50 hover:shadow-sm hover:-translate-y-[1px]"
              >
                {/* IMAGE */}
                <td className="p-5">
                  <div className="w-16 h-16 overflow-hidden rounded-xl">
                    <img
                      src={solarImage}
                      alt={product.name}
                      className="w-full h-full object-cover
                                 transition-transform duration-300
                                 hover:scale-110"
                    />
                  </div>
                </td>

                {/* NAME */}
                <td className="p-5 font-semibold text-gray-800">
                  {product.name}
                </td>

                {/* CATEGORY */}
                <td className="p-5">
                  <span className="px-3 py-1 text-sm rounded-full
                                   bg-green-100 text-green-700 font-medium">
                    {product.category}
                  </span>
                </td>

                {/* PRICE */}
                <td className="p-5 font-medium text-gray-700">
                  {product.price}
                </td>

                {/* ACTIONS */}
                <td className="p-5">
                  <div className="flex gap-4">
                    <button
                      className="text-blue-600 font-medium
                                 hover:text-blue-800
                                 transition-transform duration-200
                                 hover:scale-105"
                    >
                      Edit
                    </button>
                    <button
                      className="text-red-600 font-medium
                                 hover:text-red-800
                                 transition-transform duration-200
                                 hover:scale-105"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

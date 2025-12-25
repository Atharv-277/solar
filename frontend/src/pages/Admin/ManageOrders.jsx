const dummyOrders = [
  {
    id: "ORD001",
    customer: "Rahul Sharma",
    product: "Solar Panel 5kW",
    status: "Pending",
  },
  {
    id: "ORD002",
    customer: "Anita Verma",
    product: "Hybrid Inverter 3kVA",
    status: "Confirmed",
  },
  {
    id: "ORD003",
    customer: "Amit Patel",
    product: "Lithium Battery 10kWh",
    status: "Delivered",
  },
  {
    id: "ORD004",
    customer: "Sneha Kulkarni",
    product: "On-Grid Solar System 3kW",
    status: "Pending",
  },
  {
    id: "ORD005",
    customer: "Vikram Singh",
    product: "Off-Grid Inverter 5kVA",
    status: "Confirmed",
  },
  {
    id: "ORD006",
    customer: "Neha Joshi",
    product: "Solar Panel 550W Mono",
    status: "Delivered",
  },
  {
    id: "ORD007",
    customer: "Rohit Mehta",
    product: "Hybrid Solar Kit 5kW",
    status: "Pending",
  },
  {
    id: "ORD008",
    customer: "Pooja Nair",
    product: "Tubular Battery 200Ah",
    status: "Confirmed",
  },
  {
    id: "ORD009",
    customer: "Karan Malhotra",
    product: "Solar Water Pump",
    status: "Delivered",
  },
  {
    id: "ORD010",
    customer: "Divya Rao",
    product: "Rooftop Solar Panel 2kW",
    status: "Pending",
  },
];


export default function ManageOrders() {
  return (
    <div className="min-h-screen flex items-start justify-center bg-gradient-to-br from-gray-50 via-white to-gray-100 px-6 py-16 relative overflow-hidden">

      {/* BACKGROUND DECOR */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-green-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 -right-32 w-96 h-96 bg-emerald-200/30 rounded-full blur-3xl" />

      {/* CONTAINER */}
      <div
        className="relative z-10 w-full max-w-6xl bg-white/80 backdrop-blur-xl
                   border border-gray-200 rounded-2xl shadow-2xl
                   animate-[fadeUp_0.6s_ease-out]"
      >
        {/* HEADER */}
        <div className="p-8 border-b border-gray-200">
          <h1 className="text-3xl font-extrabold text-gray-900">
            Manage Orders
          </h1>
          <p className="mt-2 text-gray-600">
            Review customer orders and update their status
          </p>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-100/80 text-gray-700">
              <tr>
                <th className="px-6 py-4 font-semibold">Order ID</th>
                <th className="px-6 py-4 font-semibold">Customer</th>
                <th className="px-6 py-4 font-semibold">Product</th>
                <th className="px-6 py-4 font-semibold">Status</th>
              </tr>
            </thead>

            <tbody>
              {dummyOrders.map((order, index) => (
                <tr
                  key={order.id}
                  className="border-t border-gray-200
                             hover:bg-gray-50 transition"
                >
                  <td className="px-6 py-4 font-medium text-gray-900">
                    {order.id}
                  </td>
                  <td className="px-6 py-4 text-gray-700">
                    {order.customer}
                  </td>
                  <td className="px-6 py-4 text-gray-700">
                    {order.product}
                  </td>
                  <td className="px-6 py-4">
                    <select
                      defaultValue={order.status}
                      className={`px-4 py-2 rounded-lg border font-medium
                        focus:outline-none focus:ring-2 focus:ring-green-500
                        ${
                          order.status === "Pending"
                            ? "bg-yellow-50 text-yellow-700 border-yellow-200"
                            : order.status === "Confirmed"
                            ? "bg-blue-50 text-blue-700 border-blue-200"
                            : "bg-green-50 text-green-700 border-green-200"
                        }
                      `}
                    >
                      <option>Pending</option>
                      <option>Confirmed</option>
                      <option>Delivered</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* FOOTER INFO */}
        <div className="px-8 py-5 border-t border-gray-200 text-sm text-gray-500">
          Showing {dummyOrders.length} orders
        </div>
      </div>
    </div>
  );
}

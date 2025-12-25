import React from "react";
import { useNavigate } from "react-router-dom";
import solarImage from "../../assets/solar.jpg";

const dummyOrders = [
  {
    id: "ORD-1021",
    product: "Solar Panel 5kW",
    date: "12 Sep 2025",
    amount: "₹2,50,000",
    status: "Delivered",
    image: "https://images.unsplash.com/photo-1592833159155-c62df1b65634?q=80&w=300",
  },
  {
    id: "ORD-1043",
    product: "Hybrid Inverter",
    date: "28 Sep 2025",
    amount: "₹85,000",
    status: "In Progress",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=300",
  },
  {
    id: "ORD-1078",
    product: "Battery Storage Unit",
    date: "05 Oct 2025",
    amount: "₹1,20,000",
    status: "Pending",
    image: "https://images.unsplash.com/photo-1581091215367-59ab6b6e2a88?q=80&w=300",
  },
];

function getStatusStyle(status) {
  switch (status) {
    case "Delivered":
      return "bg-green-100 text-green-700";
    case "In Progress":
      return "bg-blue-100 text-blue-700";
    case "Pending":
      return "bg-yellow-100 text-yellow-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
}

export default function MyOrders() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-14">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="mb-12">
          <h1 className="text-3xl font-bold text-gray-800">
            My Orders
          </h1>
          <p className="text-gray-500 mt-2">
            Track your solar product orders and installation status
          </p>

          {/* SUMMARY */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8">
            <div className="bg-white rounded-xl shadow p-6">
              <p className="text-sm text-gray-500">Total Orders</p>
              <p className="text-2xl font-bold text-gray-800 mt-1">
                {dummyOrders.length}
              </p>
            </div>

            <div className="bg-white rounded-xl shadow p-6">
              <p className="text-sm text-gray-500">In Progress</p>
              <p className="text-2xl font-bold text-blue-600 mt-1">
                {dummyOrders.filter(o => o.status === "In Progress").length}
              </p>
            </div>

            <div className="bg-white rounded-xl shadow p-6">
              <p className="text-sm text-gray-500">Delivered</p>
              <p className="text-2xl font-bold text-green-600 mt-1">
                {dummyOrders.filter(o => o.status === "Delivered").length}
              </p>
            </div>
          </div>
        </div>

        {/* TABLE */}
        <div className="bg-white rounded-2xl shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-100 text-left text-sm text-gray-600">
              <tr>
                <th className="p-5">Product</th>
                <th className="p-5">Order ID</th>
                <th className="p-5">Date</th>
                <th className="p-5">Amount</th>
                <th className="p-5">Status</th>
                <th className="p-5">Action</th>
              </tr>
            </thead>

            <tbody>
              {dummyOrders.map((order) => (
                <tr
                  key={order.id}
                  className="border-t transition-all duration-300
                             hover:bg-gray-50 hover:shadow-sm"
                >
                  {/* PRODUCT */}
                  <td className="p-5">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-100">
                        <img
                          src={solarImage}
                          alt={order.product}
                          className="w-full h-full object-cover
                                     transition-transform duration-300
                                     hover:scale-110"
                        />
                      </div>
                      <p className="font-semibold text-gray-800">
                        {order.product}
                      </p>
                    </div>
                  </td>

                  <td className="p-5 font-medium text-gray-700">
                    {order.id}
                  </td>

                  <td className="p-5 text-gray-600">
                    {order.date}
                  </td>

                  <td className="p-5 font-semibold text-gray-800">
                    {order.amount}
                  </td>

                  <td className="p-5">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusStyle(
                        order.status
                      )}`}
                    >
                      {order.status}
                    </span>
                  </td>

                  <td className="p-5">
                    <button
                      onClick={() => navigate(`/order/${order.id}`)}
                      className="text-green-600 font-medium
                                 hover:underline hover:text-green-700"
                    >
                      View details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}

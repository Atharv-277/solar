import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import solarImage from "../../assets/solar.jpg";

const orders = [
  {
    id: "ORD-1021",
    product: "Solar Panel 5kW",
    date: "12 Sep 2025",
    amount: "₹2,50,000",
    status: "Delivered",
    address: "Pune, Maharashtra",
    image:
      "https://images.unsplash.com/photo-1592833159155-c62df1b65634?q=80&w=800",
  },
  {
    id: "ORD-1043",
    product: "Hybrid Inverter",
    date: "28 Sep 2025",
    amount: "₹85,000",
    status: "In Progress",
    address: "Mumbai, Maharashtra",
    image:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=800",
  },
  {
    id: "ORD-1078",
    product: "Battery Storage Unit",
    date: "05 Oct 2025",
    amount: "₹1,20,000",
    status: "Pending",
    address: "Nagpur, Maharashtra",
    image:
      "https://images.unsplash.com/photo-1581091215367-59ab6b6e2a88?q=80&w=800",
  },
];

export default function OrderDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const order = orders.find((o) => o.id === id);
  if (!order) return null;

  const steps = ["Pending", "In Progress", "Delivered"];
  const activeIndex = steps.indexOf(order.status);

  return (
    <div className="min-h-screen bg-[#F7F9FB] px-6 py-16">
      <div className="max-w-6xl mx-auto">

        {/* BACK */}
        <button
          onClick={() => navigate("/my-orders")}
          className="text-green-600 font-medium mb-8 hover:underline"
        >
          ← Back to My Orders
        </button>

        {/* HERO PRODUCT SECTION */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-10">
          <div className="grid md:grid-cols-2">

            {/* IMAGE */}
            <div className="relative h-80 md:h-full">
              <img
                src={solarImage}
                alt={order.product}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <p className="text-sm opacity-90">Order ID</p>
                <p className="font-semibold">{order.id}</p>
              </div>
            </div>

            {/* INFO */}
            <div className="p-10 flex flex-col justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  {order.product}
                </h1>
                <p className="text-gray-500 mt-2">
                  Ordered on {order.date}
                </p>

                <p className="text-3xl font-extrabold text-gray-900 mt-6">
                  {order.amount}
                </p>
              </div>

              <div className="mt-10">
                <p className="text-sm text-gray-500 mb-2">Installation Address</p>
                <p className="font-medium text-gray-800">
                  {order.address}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* STATUS TIMELINE */}
        <div className="bg-white rounded-3xl shadow p-10 mb-10">
          <h2 className="text-xl font-bold text-gray-800 mb-8">
            Order Progress
          </h2>

          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step} className="flex-1 text-center relative">
                {index !== 0 && (
                  <div
                    className={`absolute left-0 top-4 w-full h-[2px] ${
                      index <= activeIndex
                        ? "bg-green-500"
                        : "bg-gray-200"
                    }`}
                  />
                )}

                <div
                  className={`relative mx-auto w-8 h-8 rounded-full flex items-center justify-center
                    ${
                      index <= activeIndex
                        ? "bg-green-600 text-white"
                        : "bg-gray-200 text-gray-400"
                    }`}
                >
                  ✓
                </div>

                <p
                  className={`mt-3 text-sm font-medium ${
                    index <= activeIndex
                      ? "text-green-600"
                      : "text-gray-400"
                  }`}
                >
                  {step}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* SUPPORT / ACTIONS */}
        <div className="bg-white rounded-3xl shadow p-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <p className="text-sm text-gray-500">Need help?</p>
            <p className="font-medium text-gray-800">
              Contact our solar installation team
            </p>
          </div>

          <button
            className="px-8 py-3 rounded-xl bg-green-600 text-white font-semibold
                       hover-only:opacity-90 transition"
          >
            Contact Support
          </button>
        </div>
      </div>
    </div>
  );
}

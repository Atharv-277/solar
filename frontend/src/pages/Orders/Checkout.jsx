import React from "react";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const navigate = useNavigate();

  // TEMP dummy product (later pass via state / params)
  const product = {
    name: "Solar Panel 550W",
    price: 25000,
    quantity: 1,
  };

  const total = product.price * product.quantity;

  return (
    <div className="min-h-screen bg-[#F7F9FB] px-6 py-16">
      <div className="max-w-4xl mx-auto">

        <h1 className="text-3xl font-bold text-gray-900 mb-10">
          Checkout
        </h1>

        <div className="grid md:grid-cols-2 gap-10">

          {/* LEFT — ADDRESS */}
          <div className="bg-white rounded-2xl shadow p-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">
              Installation Address
            </h2>

            <div className="space-y-4">
              <input
                placeholder="Full Name"
                className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-600 outline-none"
              />
              <input
                placeholder="Phone Number"
                className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-600 outline-none"
              />
              <input
                placeholder="City"
                className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-600 outline-none"
              />
              <textarea
                placeholder="Installation Address"
                rows="3"
                className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-600 outline-none"
              />
            </div>
          </div>

          {/* RIGHT — ORDER SUMMARY */}
          <div className="bg-white rounded-2xl shadow p-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">
              Order Summary
            </h2>

            <div className="flex justify-between text-gray-700 mb-4">
              <span>{product.name}</span>
              <span>₹{product.price}</span>
            </div>

            <div className="flex justify-between text-gray-700 mb-4">
              <span>Quantity</span>
              <span>{product.quantity}</span>
            </div>

            <hr className="my-4" />

            <div className="flex justify-between font-bold text-lg text-gray-900">
              <span>Total</span>
              <span>₹{total}</span>
            </div>

            <button
              onClick={() => navigate("/my-orders")}
              className="mt-8 w-full py-4 rounded-xl bg-green-600 text-white font-semibold
                         hover:bg-green-700 transition"
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

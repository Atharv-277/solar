import { Link } from "react-router-dom";
import {
  PlusCircle,
  Package,
  ShoppingCart,
  TrendingUp,
} from "lucide-react";

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 px-10 py-16 relative overflow-hidden">

      {/* BACKGROUND DECOR */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-green-200/30 rounded-full blur-3xl" />
      <div className="absolute top-40 -right-32 w-96 h-96 bg-emerald-200/30 rounded-full blur-3xl" />

      {/* HEADER */}
      <div className="relative z-10 mb-14">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
          Admin Dashboard
        </h1>
        <p className="mt-2 text-gray-600 max-w-xl">
          Central control panel to manage products, orders, and platform
          performance.
        </p>
      </div>

      {/* STATS */}
      <div className="relative z-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {[
          {
            title: "Total Products",
            value: "48",
            icon: Package,
          },
          {
            title: "Total Orders",
            value: "312",
            icon: ShoppingCart,
          },
          {
            title: "Pending Orders",
            value: "18",
            icon: TrendingUp,
          },
          {
            title: "Revenue",
            value: "₹4.6L",
            icon: TrendingUp,
          },
        ].map((item, index) => (
          <div
            key={index}
            className="bg-white/80 backdrop-blur-xl border border-gray-200 rounded-2xl p-6
                       shadow-sm hover:shadow-lg transition-all duration-300
                       hover:-translate-y-1"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{item.title}</p>
                <h3 className="text-2xl font-bold text-gray-900 mt-1">
                  {item.value}
                </h3>
              </div>
              <item.icon className="w-8 h-8 text-green-600" />
            </div>
          </div>
        ))}
      </div>

      {/* ACTION CARDS */}
      <div className="relative z-10 grid md:grid-cols-3 gap-8">

        {/* ADD PRODUCT */}
        <Link
          to="/admin/add-product"
          className="group bg-white rounded-2xl p-8 border border-gray-200
                     shadow-md hover:shadow-2xl transition-all duration-500
                     hover:-translate-y-2"
        >
          <div className="flex items-center justify-between mb-6">
            <PlusCircle className="w-10 h-10 text-green-600 group-hover:scale-110 transition" />
            <span className="text-xs px-3 py-1 rounded-full bg-green-100 text-green-700 font-medium">
              Create
            </span>
          </div>

          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Add Product
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Upload new solar panels, inverters, batteries, and accessories with
            pricing and specifications.
          </p>
        </Link>

        {/* MANAGE PRODUCTS */}
        <Link
          to="/admin/manage-products"
          className="group bg-white rounded-2xl p-8 border border-gray-200
                     shadow-md hover:shadow-2xl transition-all duration-500
                     hover:-translate-y-2"
        >
          <div className="flex items-center justify-between mb-6">
            <Package className="w-10 h-10 text-green-600 group-hover:scale-110 transition" />
            <span className="text-xs px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-medium">
              Inventory
            </span>
          </div>

          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Manage Products
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Edit product details, update prices, manage stock, or remove
            outdated listings.
          </p>
        </Link>

        {/* MANAGE ORDERS */}
        <Link
          to="/admin/manage-orders"
          className="group bg-white rounded-2xl p-8 border border-gray-200
                     shadow-md hover:shadow-2xl transition-all duration-500
                     hover:-translate-y-2"
        >
          <div className="flex items-center justify-between mb-6">
            <ShoppingCart className="w-10 h-10 text-green-600 group-hover:scale-110 transition" />
            <span className="text-xs px-3 py-1 rounded-full bg-orange-100 text-orange-700 font-medium">
              Orders
            </span>
          </div>

          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Manage Orders
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Track customer orders, update order status, and handle deliveries
            efficiently.
          </p>
        </Link>
      </div>
    </div>
  );
}

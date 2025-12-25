import { useState } from "react";

export default function AddProduct() {
  const [form, setForm] = useState({
    name: "",
    category: "",
    power: "",
    price: "",
    description: "",
    image: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
    alert("Product added (frontend only)");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-gray-100 px-6 relative overflow-hidden">

      {/* BACKGROUND DECOR */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-green-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 -right-32 w-96 h-96 bg-emerald-200/30 rounded-full blur-3xl" />

      {/* CARD */}
      <div
        className="relative z-10 w-full max-w-3xl bg-white/80 backdrop-blur-xl
                   border border-gray-200 rounded-2xl shadow-2xl p-10
                   animate-[fadeUp_0.6s_ease-out]"
      >
        {/* HEADER */}
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-extrabold text-gray-900">
            Add New Product
          </h1>
          <p className="mt-2 text-gray-600">
            Fill in the details below to add a solar product
          </p>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* NAME */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Product Name
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Ex: Mono PERC Solar Panel"
              className="w-full border border-gray-300 rounded-lg px-4 py-3
                         focus:ring-2 focus:ring-green-500 focus:outline-none"
              required
            />
          </div>

          {/* CATEGORY + POWER */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category
              </label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-3
                           focus:ring-2 focus:ring-green-500 focus:outline-none"
                required
              >
                <option value="">Select Category</option>
                <option value="panel">Solar Panel</option>
                <option value="inverter">Inverter</option>
                <option value="battery">Battery</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Power Rating
              </label>
              <input
                type="text"
                name="power"
                value={form.power}
                onChange={handleChange}
                placeholder="Ex: 5kW"
                className="w-full border border-gray-300 rounded-lg px-4 py-3
                           focus:ring-2 focus:ring-green-500 focus:outline-none"
              />
            </div>
          </div>

          {/* PRICE + IMAGE */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Price (₹)
              </label>
              <input
                type="number"
                name="price"
                value={form.price}
                onChange={handleChange}
                placeholder="Ex: 45000"
                className="w-full border border-gray-300 rounded-lg px-4 py-3
                           focus:ring-2 focus:ring-green-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Image URL
              </label>
              <input
                type="text"
                name="image"
                value={form.image}
                onChange={handleChange}
                placeholder="https://example.com/image.jpg"
                className="w-full border border-gray-300 rounded-lg px-4 py-3
                           focus:ring-2 focus:ring-green-500 focus:outline-none"
              />
            </div>
          </div>

          {/* DESCRIPTION */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows="4"
              placeholder="Short product description..."
              className="w-full border border-gray-300 rounded-lg px-4 py-3
                         focus:ring-2 focus:ring-green-500 focus:outline-none resize-none"
            />
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-green-500 to-emerald-600
                       text-white py-3 rounded-lg font-semibold
                       hover:opacity-90 transition
                       transform hover:-translate-y-[1px]"
          >
            Save Product
          </button>
        </form>
      </div>
    </div>
  );
}

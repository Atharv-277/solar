import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function validateEmail(e) {
    return /^\S+@\S+\.\S+$/.test(e);
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleRegister(e) {
    e.preventDefault();
    setError("");

    if (!form.name.trim()) {
      setError("Name is required");
      return;
    }

    if (!validateEmail(form.email)) {
      setError("Enter a valid email address");
      return;
    }

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);

    // MOCK REGISTER (replace with API later)
    await new Promise((r) => setTimeout(r, 800));

    setLoading(false);
    navigate("/login");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex items-center justify-center p-6">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl border border-gray-200 grid grid-cols-1 md:grid-cols-2 overflow-hidden">

        {/* LEFT BRAND PANEL */}
        <div className="hidden md:flex flex-col justify-between p-12 bg-gradient-to-br from-green-600 to-emerald-600 text-white">
          <div>
            <h2 className="text-3xl font-bold">Solar</h2>
            <p className="mt-2 text-sm opacity-90 max-w-xs">
              Join the clean energy movement today.
            </p>
          </div>

          <div className="space-y-4 text-sm opacity-95">
            <p>✔ Track solar performance</p>
            <p>✔ Manage installations & products</p>
            <p>✔ Monitor long-term savings</p>
          </div>

          <p className="text-xs opacity-80">
            Sustainable energy starts with you 🌱
          </p>
        </div>

        {/* RIGHT FORM PANEL */}
        <div className="p-10 md:p-14 flex flex-col justify-center">
          <h1 className="text-3xl font-semibold text-gray-900">
            Create account
          </h1>
          <p className="text-gray-600 mt-2 mb-8">
            Get started with solar energy
          </p>

          <form onSubmit={handleRegister} className="space-y-6">
            {/* NAME */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Full name
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="w-full px-5 py-4 text-base rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-500 focus:outline-none"
              />
            </div>

            {/* EMAIL */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Email address
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full px-5 py-4 text-base rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-500 focus:outline-none"
              />
            </div>

            {/* PASSWORD */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full px-5 py-4 text-base rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-500 focus:outline-none"
              />
            </div>

            {/* CONFIRM PASSWORD */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Confirm password
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full px-5 py-4 text-base rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-500 focus:outline-none"
              />
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 text-base font-semibold rounded-xl bg-gradient-to-r from-green-600 to-emerald-600 text-white hover:opacity-95 transition"
            >
              {loading ? "Creating account..." : "Sign up"}
            </button>

            <p className="text-sm text-gray-500 text-center">
              Already have an account?{" "}
              <Link to="/login" className="text-green-600 font-medium">
                Sign in
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

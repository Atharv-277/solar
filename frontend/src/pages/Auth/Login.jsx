import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function validateEmail(e) {
    return /^\S+@\S+\.\S+$/.test(e);
  }

  async function handleLogin(e) {
    e.preventDefault();
    setError("");

    if (!validateEmail(email)) {
      setError("Enter a valid email address");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    // MOCK LOGIN (replace with API later)
    await new Promise((r) => setTimeout(r, 700));

    setLoading(false);

    // ✅ REDIRECT TO MY ORDERS
    navigate("/my-orders");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex items-center justify-center p-6">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl border border-gray-200 grid grid-cols-1 md:grid-cols-2 overflow-hidden">

        {/* LEFT BRAND PANEL */}
        <div className="hidden md:flex flex-col justify-between p-12 bg-gradient-to-br from-green-600 to-emerald-600 text-white">
          <div>
            <h2 className="text-3xl font-bold">Solar</h2>
            <p className="mt-2 text-sm opacity-90 max-w-xs">
              Clean, reliable solar energy for modern homes.
            </p>
          </div>

          <div className="space-y-4 text-sm opacity-95">
            <p>✔ Monitor your solar usage</p>
            <p>✔ Manage products & orders</p>
            <p>✔ Track savings & performance</p>
          </div>

          <p className="text-xs opacity-80">
            Powering a greener future 🌱
          </p>
        </div>

        {/* RIGHT FORM PANEL */}
        <div className="p-10 md:p-14 flex flex-col justify-center">
          <h1 className="text-3xl font-semibold text-gray-900">
            Sign in
          </h1>
          <p className="text-gray-600 mt-2 mb-8">
            Access your solar dashboard
          </p>

          <form onSubmit={handleLogin} className="space-y-6">
            {/* EMAIL */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Email address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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
              {loading ? "Signing in..." : "Login"}
            </button>

            <p className="text-sm text-gray-500 text-center">
              Don’t have an account?{" "}
              <span
                onClick={() => navigate("/register")}
                className="text-green-600 font-medium cursor-pointer hover:underline"
              >
                Sign up
              </span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

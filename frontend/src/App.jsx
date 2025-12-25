import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";

// Public Pages
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import ServicesList from "./pages/Services/ServicesList.jsx";
import ProductList from "./pages/Products/ProductList.jsx";
import ProductDetails from "./pages/Products/ProductDetails.jsx";
import OrderDetails from "./pages/Orders/OrderDetails";
import Checkout from "./pages/Orders/Checkout";

// Auth
import Login from "./pages/Auth/Login.jsx";
import Register from "./pages/Auth/Register.jsx";

// User
import MyOrders from "./pages/Orders/MyOrders.jsx";

// Admin
import AdminDashboard from "./pages/Admin/AdminDashboard.jsx";
import AddProduct from "./pages/Admin/AddProduct.jsx";
import ManageOrders from "./pages/Admin/ManageOrders.jsx";
import ManageProducts from "./pages/Admin/ManageProducts";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      {/* Push content below fixed navbar */}
      <div className="pt-20">
        <Routes>
          {/* Public */}
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/services" element={<ServicesList />} />
          <Route path="/about" element={<About />} />
            <Route path="/order/:id" element={<OrderDetails />} />
            <Route path="/checkout" element={<Checkout />} />

          {/* Auth */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* User */}
          <Route path="/my-orders" element={<MyOrders />} />

          {/* Admin */}
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/add-product" element={<AddProduct />} />
          <Route path="/admin/manage-orders" element={<ManageOrders />} />
          <Route path="/admin/manage-products" element={<ManageProducts />} />

        </Routes>
      </div>
    </BrowserRouter>
  );
}

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Services from "./Pages/Services";
import Contact from "./Pages/Contact";
import Products from "./Pages/Products";
import ProductDetail from "./Pages/ProductDetail";
import AdminLogin from "./Pages/AdminLogin";
import AdminDashboard from "./Pages/AdminDashboard";
import { CartProvider } from "./context/CartContext";

const App = () => {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route
            path="/"
            element={<Home />}
          />
          <Route
            path="/about"
            element={<About />}
          />
          <Route
            path="/services"
            element={<Services />}
          />
          <Route
            path="/contact"
            element={<Contact />}
          />
          <Route
            path="/products"
            element={<Products />}
          />
          <Route
            path="/product/:id"
            element={<ProductDetail />}
          />

          {/* Admin Routes */}
          <Route
            path="/admin-login"
            element={<AdminLogin />}
          />
          <Route
            path="/admin-dashboard"
            element={<AdminDashboard />}
          />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
};

export default App;
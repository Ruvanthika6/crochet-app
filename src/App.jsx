import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/home.jsx";
import About from "./pages/about.jsx";
import Products from "./pages/product.jsx";
import Contact from "./pages/Contact.jsx";
import ProductAPI from "./components/ProductAPI.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import Checkout from "./pages/Checkout.jsx";
import Login from "./pages/Login.jsx";
import Customize from "./pages/Customize.jsx";
import MyOrders from "./pages/MyOrders.jsx";
import Footer from "./components/Footer.jsx";
import { ProductProvider } from "./context/ProductContext.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import { CustomOrderProvider } from "./context/CustomOrderContext.jsx";
import "./index.css";

export default function App() {
  return (
    <AuthProvider>
      <CustomOrderProvider>
        <ProductProvider>
          <Router>
            <div className="app">
              <Navbar />
              <div className="container">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/customize" element={<Customize />} />
                  <Route path="/my-orders" element={<MyOrders />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/products" element={<Products />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/checkout" element={<Checkout />} />
                  <Route path="/api-demo" element={<ProductAPI />} />
                  <Route path="/admin" element={<AdminDashboard />} />
                </Routes>
              </div>
              <Footer />
            </div>
          </Router>
        </ProductProvider>
      </CustomOrderProvider>
    </AuthProvider>
  );
}

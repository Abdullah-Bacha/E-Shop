import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import gsap from "gsap";

import Home from "../pages/Home";
import Cart from "../pages/Cart";
import Login from "../pages/Login";
import Checkout from "../pages/Checkout";
import ProductDetails from "../pages/ProductDetails";
import Wishlist from "../pages/Wishlist";
import Orders from "../pages/Orders";
import Shop from "../pages/Shop";
import Layout from "../components/layout/Layout";
import ProtectedRoute from "./ProtectedRoute";
import OrderSuccess from "../pages/OrderSuccess";
import OrderTracking from "../pages/OrderTracking";
import Dashboard from "../pages/Dashboard";


export default function AppRoutes() {
  const location = useLocation();

  // 1. Scroll to Top on every route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // 2. Global Page Fade Transition Logic
  useEffect(() => {
    gsap.fromTo(
      ".page-wrapper",
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }
    );
  }, [location]);

  return (
    <Layout>
      {/* Wrapper div for GSAP transitions */}
      <div className="page-wrapper">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/login" element={<Login />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/wishlist" element={<Wishlist />} />

          {/* Protected Routes: Only for logged-in users */}
          <Route
            path="/cart"
            element={
              <ProtectedRoute>
                <Cart />
              </ProtectedRoute>
            }
          />
          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />
          <Route
            path="/orders"
            element={
              <ProtectedRoute>
                <Orders />
              </ProtectedRoute>
            }
          />
          <Route path="/order-success" element={<OrderSuccess />} />
          <Route path="/order-tracking" element={<OrderTracking />} />
          <Route path="/dashboard" element={<Dashboard />} />
          
          {/* 404 Redirect or fallback can be added here */}
        </Routes>
      </div>
    </Layout>
  );
}

import ReactDOM from "react-dom/client";
import App from "./App";

import { Toaster } from "react-hot-toast";
import "./index.css";

import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";
import { WishlistProvider } from "./context/WishlistContext";
import { OrderProvider } from "./context/OrderContext";



ReactDOM.createRoot(document.getElementById("root")).render(
  <OrderProvider>
    <WishlistProvider>
    <AuthProvider>
      <CartProvider>
        <App />
        <Toaster position="top-right" />
      </CartProvider>
    </AuthProvider>
    </WishlistProvider>
    </OrderProvider>
);
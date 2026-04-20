import { useCart } from "../context/CartContext";
import { useOrder } from "../context/OrderContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { FaMapMarkerAlt, FaCheckCircle } from "react-icons/fa";
import gsap from "gsap";

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  const { placeOrder } = useOrder();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);

  const cardRef = useRef(null);
  const btnRef = useRef(null);

  // 🎬 Entry animation
  useEffect(() => {
    gsap.fromTo(
      cardRef.current,
      { opacity: 0, y: 40, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "power3.out" }
    );
  }, []);

  const handleOrder = () => {
    if (!user) return navigate("/login");

    if (!address.trim()) {
      gsap.to(cardRef.current, {
        x: 10,
        duration: 0.1,
        repeat: 5,
        yoyo: true,
      });
      return;
    }

    setLoading(true);

    // button animation
    gsap.to(btnRef.current, {
      scale: 0.95,
      duration: 0.2,
      yoyo: true,
      repeat: 1,
    });

    setTimeout(() => {
      const order = placeOrder(cart, cartTotal, user);

      clearCart();
      setLoading(false);

      // success animation before redirect
      gsap.to(cardRef.current, {
        scale: 1.05,
        duration: 0.3,
        yoyo: true,
        repeat: 1,
        onComplete: () => {
          navigate("/order-success", { state: order });
        },
      });
    }, 1200);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-base-100">

      {/* CARD */}
      <div
        ref={cardRef}
        className="w-full max-w-xl bg-base-200 border border-base-200 shadow-2xl rounded-3xl p-8"
      >

        {/* HEADER */}
        <div className="flex items-center gap-2 mb-6">
          <FaMapMarkerAlt className="text-primary text-xl" />
          <h1 className="text-2xl font-black">Checkout</h1>
        </div>

        {/* ADDRESS */}
        <label className="text-sm font-bold text-base-content/50 mb-2 block">
          Shipping Address
        </label>

        <textarea
          className="textarea w-full h-28 rounded-xl border border-base-300 focus:border-primary transition-all"
          placeholder="Enter your full address..."
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        {/* SUMMARY */}
        <div className="mt-6 bg-base-100 p-4 rounded-xl border border-base-200">
          <p className="flex justify-between text-sm">
            <span>Total Items</span>
            <span className="font-bold">{cart.length}</span>
          </p>

          <p className="flex justify-between text-sm mt-2">
            <span>Total Amount</span>
            <span className="font-black text-primary">
              ${cartTotal.toFixed(2)}
            </span>
          </p>
        </div>

        {/* BUTTON */}
        <button
          ref={btnRef}
          onClick={handleOrder}
          disabled={loading}
          className="btn btn-primary w-full mt-6 rounded-xl text-lg shadow-lg hover:scale-105 transition-all"
        >
          {loading ? "Processing Order..." : "Place Order"}
        </button>

      </div>
    </div>
  );
}
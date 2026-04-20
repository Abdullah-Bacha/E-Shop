import { useState } from "react";
import { FaSearch, FaBox } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function OrderTracking() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [orderId, setOrderId] = useState("");
  const [order, setOrder] = useState(null);

  const trackOrder = () => {
    if (!user) {
      navigate("/login");
      return;
    }

    if (!orderId.trim()) return;

    setOrder({
      id: orderId,
      status: "Processing",
      items: 3,
      total: 120,
    });
  };

  return (
    <div className="max-w-2xl mx-auto p-6 text-center">

      <h1 className="text-3xl font-black mb-6">Track Your Order</h1>

      <div className="flex gap-2 mb-6">
        <input
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
          placeholder="Enter Order ID"
          className="input input-bordered w-full"
        />

        <button onClick={trackOrder} className="btn btn-primary">
          <FaSearch />
        </button>
      </div>

      {order && (
        <div className="bg-base-200 p-6 rounded-2xl shadow">
          <FaBox className="text-primary text-4xl mx-auto mb-3" />

          <p className="font-bold">Order ID: {order.id}</p>
          <p>
            Status: <span className="text-yellow-500">{order.status}</span>
          </p>
          <p>Items: {order.items}</p>
          <p>Total: ${order.total}</p>
        </div>
      )}
    </div>
  );
}
import { useOrder } from "../context/OrderContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const { orders } = useOrder();
  const { user } = useAuth();
  const navigate = useNavigate();

  

  const userOrders = orders.filter((o) => o.user === user.email);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold">My Orders</h1>
        <p className="text-sm text-gray-500">
          Manage and track your orders
        </p>
      </div>

      {/* Empty State */}
      {userOrders.length === 0 ? (
        <div className="text-center py-16 border rounded-lg">
          <p className="text-gray-500 mb-4">No orders yet</p>
          <button
            onClick={() => navigate("/shop")}
            className="btn btn-primary btn-sm"
          >
            Start Shopping
          </button>
        </div>
      ) : (
        <div className="border rounded-lg overflow-hidden">

          {/* Table Header */}
          <div className="grid grid-cols-4 bg-base-200 p-3 text-sm font-semibold">
            <span>Order ID</span>
            <span>Date</span>
            <span>Status</span>
            <span className="text-right">Total</span>
          </div>

          {/* Orders */}
          {userOrders.map((order) => (
            <div
              key={order.id}
              className="grid grid-cols-4 p-3 border-t text-sm items-center hover:bg-base-100 transition"
            >
              <span className="font-mono">{order.id}</span>

              <span className="text-gray-500">
                {new Date(order.date).toLocaleDateString()}
              </span>

              <span
                className={`font-medium ${
                  order.status === "Processing"
                    ? "text-yellow-500"
                    : "text-green-600"
                }`}
              >
                {order.status}
              </span>

              <span className="text-right font-semibold">
                ${Number(order.total).toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Action */}
      <div className="mt-6 text-right">
        <button
          onClick={() => navigate("/track-order")}
          className="text-sm text-primary hover:underline"
        >
          Track an Order →
        </button>
      </div>

    </div>
  );
}
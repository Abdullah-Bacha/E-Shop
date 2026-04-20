import { useLocation, useNavigate } from "react-router-dom";

export default function OrderSuccess() {
  const { state: order } = useLocation();
  const navigate = useNavigate();

  if (!order) {
    return (
      <div className="p-10 text-center">
        <h2>No order found</h2>
        <button className="btn" onClick={() => navigate("/")}>
          Go Home
        </button>
      </div>
    );
  }

  return (
    <div className="text-center p-10">

      <h1 className="text-4xl font-black text-green-600">
        Order Confirmed 🎉
      </h1>

      <p className="mt-4 font-bold">Order ID: {order.id}</p>

      <p className="mt-2 text-gray-500">
        Status: {order.status}
      </p>

      <p className="mt-2">
        Total: ${order.total}
      </p>

      <button
        onClick={() => navigate("/dashboard")}
        className="btn btn-primary mt-6"
      >
        Go to Dashboard
      </button>

    </div>
  );
}
import { useOrder } from "../context/OrderContext";
import { useEffect, useRef } from "react";
import {
  FaBox,
  FaChevronRight,
  FaClock,
  FaCheckCircle,
  FaHistory,
} from "react-icons/fa";
import gsap from "gsap";

export default function Orders() {
  const { orders } = useOrder();
  const listRef = useRef(null);

  useEffect(() => {
    if (orders.length > 0) {
      gsap.fromTo(
        ".order-card",
        { opacity: 0, y: 40, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
        }
      );
    } else {
      gsap.fromTo(
        ".empty-box",
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.8, ease: "back.out(2)" }
      );
    }
  }, [orders.length]);

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-10 min-h-screen bg-base-100">

      {/* HEADER */}
      <div className="flex items-center gap-3 mb-10">
        <FaHistory className="text-primary text-2xl animate-pulse" />
        <h1 className="text-3xl font-black tracking-tight">
          Order History
        </h1>
      </div>

      {/* EMPTY STATE */}
      {orders.length === 0 ? (
        <div className="empty-box text-center py-24 bg-gradient-to-br from-base-200/40 to-base-100 rounded-3xl border border-dashed border-base-300 shadow-inner">

          <FaBox
            size={60}
            className="mx-auto mb-4 text-gray-300 animate-bounce"
          />

          <h2 className="text-2xl font-bold mb-2">No Orders Yet</h2>

          <p className="text-gray-500 max-w-md mx-auto">
            Your order history will appear here once you complete your first purchase.
          </p>
        </div>
      ) : (
        <div className="space-y-6" ref={listRef}>
          {orders.map((order, i) => (
            <div
              key={order.id}
              className="order-card group relative bg-white/80 backdrop-blur-xl border border-base-200 p-6 rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:scale-[1.01]"
            >
              {/* Glow effect */}
              <div className="absolute inset-0 rounded-3xl bg-primary/5 opacity-0 group-hover:opacity-100 transition-all duration-300"></div>

              {/* TOP */}
              <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-5 border-b border-base-200 pb-4 relative z-10">

                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                    Order ID
                  </p>
                  <h2 className="text-sm font-black font-mono tracking-wider">
                    {order.id}
                  </h2>
                </div>

                <div className="flex items-center gap-6">

                  <div className="text-right">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                      Date
                    </p>
                    <p className="text-sm font-semibold">
                      {order.date || "N/A"}
                    </p>
                  </div>

                  {/* STATUS */}
                  <div
                    className={`flex items-center gap-2 px-5 py-2 rounded-xl font-bold text-sm shadow-sm transition-all duration-300 ${
                      order.status === "Processing"
                        ? "bg-blue-100 text-blue-600"
                        : "bg-green-100 text-green-600"
                    }`}
                  >
                    {order.status === "Processing" ? (
                      <FaClock />
                    ) : (
                      <FaCheckCircle />
                    )}
                    {order.status}
                  </div>
                </div>
              </div>

              {/* ITEMS */}
              <div className="flex items-center justify-between relative z-10">

                <div className="flex -space-x-3">
                  {(order.items || []).slice(0, 4).map((item, index) => (
                    <div
                      key={index}
                      className="h-12 w-12 rounded-full bg-white shadow-md ring-2 ring-white overflow-hidden hover:scale-110 transition-transform duration-300"
                    >
                      <img
                        src={item.image}
                        alt="product"
                        className="h-full w-full object-contain p-1"
                      />
                    </div>
                  ))}

                  {(order.items || []).length > 4 && (
                    <div className="h-12 w-12 flex items-center justify-center rounded-full bg-gray-100 text-xs font-bold text-gray-600 ring-2 ring-white">
                      +{order.items.length - 4}
                    </div>
                  )}
                </div>

                <div className="text-right">
                  <p className="text-3xl font-black text-primary drop-shadow-sm">
                    ${Number(order.total || 0).toFixed(2)}
                  </p>
                  <p className="text-xs text-gray-400">
                    {(order.items || []).length} items
                  </p>
                </div>
              </div>

              {/* BUTTON */}
              <div className="mt-6 flex justify-end relative z-10">
                <button className="group flex items-center gap-1 text-primary font-bold text-sm hover:gap-3 transition-all duration-300">
                  Track Order
                  <FaChevronRight className="text-xs group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
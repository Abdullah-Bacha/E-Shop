import { createContext, useContext, useState } from "react";

const OrderContext = createContext();

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState(() => {
    return JSON.parse(localStorage.getItem("eshop_orders")) || [];
  });

  const placeOrder = (cart, total, user) => {
    const newOrder = {
      id: "ORD-" + Date.now(),
      items: cart,
      total,
      user: user?.email,
      status: "Processing",
      date: new Date().toISOString(),
    };

    const updatedOrders = [newOrder, ...orders];

    setOrders(updatedOrders);
    localStorage.setItem("eshop_orders", JSON.stringify(updatedOrders));

    return newOrder;
  };

  return (
    <OrderContext.Provider value={{ orders, placeOrder }}>
      {children}
    </OrderContext.Provider>
  );
}

export const useOrder = () => useContext(OrderContext);
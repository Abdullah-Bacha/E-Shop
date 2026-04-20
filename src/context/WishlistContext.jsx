import { createContext, useContext, useState, useEffect } from "react";

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  // 1. PERSISTENCE: Initialize from localStorage
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem("eshop_wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  // Sync with localStorage whenever wishlist changes
  useEffect(() => {
    localStorage.setItem("eshop_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  // 2. TOGGLE LOGIC: Returns 'added' or 'removed' status for GSAP triggers
  const toggleWishlist = (product) => {
    let action = "";
    setWishlist((prev) => {
      const exists = prev.find((item) => item.id === product.id);

      if (exists) {
        action = "removed";
        return prev.filter((item) => item.id !== product.id);
      }

      action = "added";
      return [...prev, product];
    });
    
    return action; // Use this returned value to trigger specific GSAP animations
  };

  // 3. HELPER: Check if an item is wishlisted (Useful for styling icons)
  const isInWishlist = (productId) => {
    return wishlist.some((item) => item.id === productId);
  };

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => useContext(WishlistContext);

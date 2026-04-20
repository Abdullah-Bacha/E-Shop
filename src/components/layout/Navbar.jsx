import { NavLink } from "react-router-dom";
import { useEffect, useRef } from "react";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { ShoppingCart, Heart, User, Home, Store } from "lucide-react";
import gsap from "gsap";

export default function Navbar() {
  const { cart } = useCart();
  const { wishlist } = useWishlist();
  const navRef = useRef(null);

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power4.out" }
    );

    // 🔥 Hover animation for buttons
    gsap.utils.toArray(".nav-btn").forEach((btn) => {
      btn.addEventListener("mouseenter", () => {
        gsap.to(btn, { scale: 1.08, duration: 0.2 });
      });

      btn.addEventListener("mouseleave", () => {
        gsap.to(btn, { scale: 1, duration: 0.2 });
      });
    });
  }, []);

  // 🔥 Active link style
  const linkClass = ({ isActive }) =>
    `nav-btn btn btn-ghost btn-sm normal-case gap-2 relative transition-all duration-300 ${
      isActive ? "text-primary font-bold" : ""
    }`;

  return (
    <div
      ref={navRef}
      className="navbar bg-base-100 shadow-lg px-4 md:px-8 sticky top-0 z-50"
    >
      {/* LOGO */}
      <div className="flex-1">
        <NavLink
          to="/"
          className="flex items-center gap-2 text-2xl font-extrabold tracking-tight"
        >
          <Store className="text-primary" size={28} />
          <span className="hidden sm:inline">ShopZone</span>
        </NavLink>
      </div>

      {/* LINKS */}
      <div className="flex gap-1 md:gap-4 items-center">

        {/* HOME */}
        <NavLink to="/" className={linkClass}>
          <Home size={18} />
          <span className="hidden md:inline">Home</span>

          {/* 🔥 underline animation */}
          <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full"></span>
        </NavLink>

        {/* CART */}
        <NavLink to="/cart" className={linkClass}>
          <ShoppingCart size={18} />
          <span className="hidden md:inline">Cart</span>

          {totalItems > 0 && (
            <span className="badge badge-primary badge-sm absolute -top-1 -right-1 md:relative md:top-0">
              {totalItems}
            </span>
          )}
        </NavLink>

        {/* WISHLIST */}
        <NavLink to="/wishlist" className={linkClass}>
          <Heart size={18} className="text-secondary" />
          <span className="hidden md:inline">Wishlist</span>

          {wishlist.length > 0 && (
            <span className="badge badge-secondary badge-sm absolute -top-1 -right-1 md:relative md:top-0">
              {wishlist.length}
            </span>
          )}
        </NavLink>

        {/* LOGIN */}
        <NavLink
          to="/login"
          className={({ isActive }) =>
            `btn btn-primary btn-sm ml-2 px-6 rounded-full transition-all duration-300 ${
              isActive ? "scale-105" : ""
            }`
          }
        >
          <User size={18} />
          <span className="hidden md:inline">Login</span>
        </NavLink>

      </div>
    </div>
  );
}
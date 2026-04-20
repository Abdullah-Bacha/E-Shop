import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { useEffect, useRef } from "react";
import { FaHeart, FaTrashAlt, FaShoppingCart, FaArrowRight, FaRegHeart } from "react-icons/fa";
import toast from "react-hot-toast";
import gsap from "gsap";
import { Link } from "react-router-dom";

export default function Wishlist() {
  const { wishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const wishlistRef = useRef(null);

  // GSAP: Staggered entrance for wishlist items
  useEffect(() => {
    if (wishlist.length > 0) {
      gsap.fromTo(".wishlist-card", 
        { opacity: 0, scale: 0.9, y: 20 }, 
        { opacity: 1, scale: 1, y: 0, duration: 0.5, stagger: 0.1, ease: "back.out(1.2)" }
      );
    }
  }, [wishlist.length]);

  const handleAddToCart = (product) => {
    addToCart(product);
    toast.success("Moved to cart!", {
      icon: <FaShoppingCart className="text-primary" />,
      style: { borderRadius: '10px', background: '#333', color: '#fff' }
    });
  };

  const handleRemove = (product) => {
    toggleWishlist(product);
    toast.error("Removed from favorites");
  };

  if (wishlist.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <div className="bg-secondary/10 p-8 rounded-full mb-6">
          <FaRegHeart size={60} className="text-secondary opacity-50" />
        </div>
        <h2 className="text-3xl font-black mb-2">Your wishlist is empty</h2>
        <p className="text-gray-500 mb-8 max-w-xs">Save items you love here to find them easily later.</p>
        <Link to="/" className="btn btn-primary px-8 rounded-full normal-case">
          Browse Collection <FaArrowRight size={14} className="ml-2" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-10">
      <h1 className="text-3xl font-black mb-10 flex items-center gap-3">
        <FaHeart className="text-secondary" /> My Favorites
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8" ref={wishlistRef}>
        {wishlist.map((item) => (
          <div
            key={item.id}
            className="wishlist-card group bg-base-100 border border-base-200 rounded-4xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500"
          >
            {/* IMAGE SECTION */}
            <div className="relative p-8 bg-gray-600 group-hover:bg-white/20 transition-colors">
              <img
                src={item.image}
                alt={item.title}
                className="h-48 w-full object-contain group-hover:scale-120 transition-transform duration-500"
              />
              <button 
                onClick={() => handleRemove(item)}
                className="absolute top-4 right-4 p-3 bg-white/80 backdrop-blur-md rounded-full text-gray-400 hover:text-error hover:bg-white shadow-sm transition-all"
              >
                <FaTrashAlt size={16} />
              </button>
            </div>

            {/* CONTENT SECTION */}
            <div className="p-6">
              <h2 className="text-sm font-bold h-10 overflow-hidden line-clamp-2 leading-tight mb-2">
                {item.title}
              </h2>
              <p className="text-2xl font-black text-primary mb-6">${item.price}</p>

              <button
                onClick={() => handleAddToCart(item)}
                className="btn btn-primary w-full rounded-2xl gap-2 normal-case font-bold shadow-lg shadow-primary/20"
              >
                <FaShoppingCart size={16} /> Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

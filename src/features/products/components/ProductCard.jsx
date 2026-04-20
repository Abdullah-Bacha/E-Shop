  import { Link } from "react-router-dom";
  import { useEffect, useRef } from "react";
  import { useCart } from "../../../context/CartContext";
  import { useWishlist } from "../../../context/WishlistContext";
  import { FaShoppingCart, FaHeart, FaRegHeart } from "react-icons/fa";
  import toast from "react-hot-toast";
  import gsap from "gsap";

  export default function ProductCard({ product }) {
    const { addToCart } = useCart();
    const { toggleWishlist, isInWishlist } = useWishlist();
    const cardRef = useRef(null);
    const heartRef = useRef(null);
    const isLiked = isInWishlist(product.id);

    // GSAP: Entry animation for the card
    useEffect(() => {
      gsap.fromTo(cardRef.current, 
        { opacity: 0, scale: 0.9 }, 
        { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.7)" }
      );
    }, []);

    const handleAdd = () => {
      addToCart(product);
      toast.success("Added to cart", {
        icon: <FaShoppingCart className="text-primary" />,
        style: { borderRadius: '10px', background: '#333', color: '#fff' }
      });
    };

    const handleWishlist = () => {
      toggleWishlist(product);
      
      // GSAP: Pop animation for the heart button
      gsap.fromTo(heartRef.current, 
        { scale: 1.5 }, 
        { scale: 1, duration: 0.4, ease: "elastic.out(1, 0.3)" }
      );

      if (isLiked) {
        toast.error("Removed from wishlist");
      } else {
        toast.success("Saved to wishlist");
      }
    };

    return (
      <div 
        ref={cardRef}
        className="card bg-base-100 shadow-md hover:shadow-2xl transition-all duration-300 group border border-base-200"
      >
        {/* Wishlist Button */}
        <button
          ref={heartRef}
          onClick={handleWishlist}
          className="btn btn-sm btn-circle absolute top-3 right-3 z-10 bg-white/80 backdrop-blur-sm border-none shadow-sm hover:bg-white"
        >
          {isLiked ? (
            <FaHeart className="text-red-500 animate-pulse" size={18} />
          ) : (
            <FaRegHeart className="text-gray-400" size={18} />
          )}
        </button>

        {/* Product Image */}
        <Link to={`/product/${product.id}`} className="overflow-hidden rounded-t-2xl">
          <figure className="p-6 bg-gray-700 group-hover:bg-white/10 transition-colors duration-300">
            <img
              src={product.image}
              alt={product.title}
              className="h-48 w-full object-contain group-hover:scale-120 transition-transform duration-500"
            />
          </figure>
        </Link>

        {/* Product Info */}
        <div className="card-body p-5">
          <div className="text-xs uppercase text-gray-400 font-bold tracking-widest mb-1">
            Category
          </div>
          <h2 className="card-title text-sm font-semibold h-10 overflow-hidden line-clamp-2 leading-tight">
            {product.title}
          </h2>

          <div className="flex justify-between items-center mt-4">
            <span className="text-xl font-black text-primary">${product.price}</span>
            
            <button
              onClick={handleAdd}
              className="btn btn-primary px-6 btn-sm rounded-lg flex gap-2 normal-case"
            >
              <FaShoppingCart size={18} />
              Add
            </button>
          </div>
        </div>
      </div>
    );
  }

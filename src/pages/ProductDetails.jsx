import { useEffect, useState, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { FaShoppingCart, FaHeart, FaRegHeart, FaArrowLeft, FaShieldAlt, FaTruck, FaStar } from "react-icons/fa";
import toast from "react-hot-toast";
import gsap from "gsap";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  
  const imgRef = useRef(null);
  const infoRef = useRef(null);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_BASE_URL}/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        // GSAP: Animate details in after data loads
        gsap.fromTo(infoRef.current, { opacity: 0, x: 50 }, { opacity: 1, x: 0, duration: 0.8, delay: 0.2 });
        gsap.fromTo(imgRef.current, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.8 });
      });
  }, [id]);

  if (!product) {
    return (
      <div className="max-w-6xl mx-auto p-8 grid md:grid-cols-2 gap-12 animate-pulse">
        <div className="bg-base-200 h-[400px] rounded-3xl"></div>
        <div className="space-y-6">
          <div className="h-10 bg-base-200 w-3/4"></div>
          <div className="h-32 bg-base-200 w-full"></div>
          <div className="h-12 bg-base-200 w-1/4"></div>
        </div>
      </div>
    );
  }

  const handleAdd = () => {
    addToCart(product);
    toast.success("Added to cart successfully!");
  };

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-10">
      {/* Back Button */}
      <Link to="/" className="btn btn-ghost btn-sm mb-8 gap-2 opacity-50 hover:opacity-100 transition-all">
        <FaArrowLeft size={12} /> Back to Collection
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
        
        {/* 1. PRODUCT IMAGE (GSAP Animated) */}
        <div ref={imgRef} className="flex justify-center items-center bg-white p-10 rounded-[2.5rem] border border-base-200 shadow-sm">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-[450px] w-full object-contain hover:scale-105 transition-transform duration-700"
          />
        </div>

        {/* 2. PRODUCT INFO */}
        <div ref={infoRef} className="flex flex-col">
          <div className="flex justify-between items-start mb-4">
            <span className="badge badge-outline uppercase tracking-widest text-[10px] font-bold px-4 py-3">
              {product.category}
            </span>
            <button 
              onClick={() => toggleWishlist(product)}
              className="btn btn-ghost btn-circle shadow-sm"
            >
              {isInWishlist(product.id) ? <FaHeart className="text-red-500" size={22} /> : <FaRegHeart size={22} />}
            </button>
          </div>

          <h1 className="text-4xl md:text-5xl font-black tracking-tighter leading-tight mb-4">
            {product.title}
          </h1>

          <div className="flex items-center gap-2 mb-6">
            <div className="flex text-yellow-400">
              <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
            </div>
            <span className="text-xs font-bold opacity-50">(120+ Customer Reviews)</span>
          </div>

          <p className="text-gray-500 text-lg leading-relaxed mb-8">
            {product.description}
          </p>

          <div className="mb-10">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Price</p>
            <p className="text-5xl font-black text-primary">${product.price}</p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <button
              onClick={handleAdd}
              className="btn btn-primary btn-lg flex-1 rounded-2xl gap-3 shadow-xl shadow-primary/20 normal-case"
            >
              <FaShoppingCart /> Add to Cart
            </button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-2 gap-4 border-t border-base-200 pt-8">
            <div className="flex items-center gap-3">
              <FaTruck className="text-primary" />
              <span className="text-xs font-bold">Fast Delivery</span>
            </div>
            <div className="flex items-center gap-3">
              <FaShieldAlt className="text-primary" />
              <span className="text-xs font-bold">2-Year Warranty</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

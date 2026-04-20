import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import { useEffect, useRef } from "react";
import { FaTrashAlt, FaPlus, FaMinus, FaArrowLeft, FaShoppingCart, FaCreditCard } from "react-icons/fa";
import gsap from "gsap";

export default function Cart() {
    const { cart, increaseQty, decreaseQty, removeFromCart, cartTotal } = useCart();
    const listRef = useRef(null);

    // GSAP: Staggered animation for cart items
    useEffect(() => {
        if (cart.length > 0) {
            gsap.fromTo(".cart-item", 
                { opacity: 0, x: -30 }, 
                { opacity: 1, x: 0, duration: 0.6, stagger: 0.1, ease: "power2.out" }
            );
        }
    }, [cart.length]);

    if (cart.length === 0) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
                <div className="bg-base-200 p-8 rounded-full mb-6">
                    <FaShoppingCart size={60} className="text-gray-400" />
                </div>
                <h2 className="text-3xl font-black mb-2">Your cart is empty</h2>
                <p className="text-gray-500 mb-8 max-w-xs">Looks like you haven't added anything to your cart yet.</p>
                <Link to="/" className="btn btn-primary px-8 rounded-full normal-case">
                    <FaArrowLeft size={14} className="mr-2" /> Start Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto p-4 md:p-8">
            <h1 className="text-3xl font-black mb-8 flex items-center gap-3">
                Shopping Cart <span className="text-sm font-normal opacity-50">({cart.length} items)</span>
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                
                {/* 1. LEFT SIDE: Items List */}
                <div className="lg:col-span-2 space-y-4" ref={listRef}>
                    {cart.map((item) => (
                        <div
                            key={item.id}
                            className="cart-item flex flex-col sm:flex-row items-center gap-6 p-5 bg-base-100 border border-base-300 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
                        >
                            <img src={item.image} alt={item.title} className="w-20 h-20 object-contain" />
                            
                            <div className="flex-1 text-center sm:text-left">
                                <h2 className="font-bold text-lg line-clamp-1">{item.title}</h2>
                                <p className="text-primary font-black text-xl">${item.price}</p>
                            </div>

                            {/* Quantity Controls */}
                            <div className="flex items-center bg-base-200 rounded-lg p-1">
                                <button
                                    onClick={() => decreaseQty(item.id)}
                                    className="btn btn-ghost btn-xs sm:btn-sm text-error"
                                >
                                    <FaMinus size={12} />
                                </button>
                                <span className="w-10 text-center font-bold">{item.qty}</span>
                                <button
                                    onClick={() => increaseQty(item.id)}
                                    className="btn btn-ghost btn-xs sm:btn-sm text-success"
                                >
                                    <FaPlus size={12} />
                                </button>
                            </div>

                            <button
                                onClick={() => removeFromCart(item.id)}
                                className="btn btn-ghost btn-circle btn-sm text-gray-400 hover:text-error"
                            >
                                <FaTrashAlt size={16} />
                            </button>
                        </div>
                    ))}
                </div>

                {/* 2. RIGHT SIDE: Summary Card */}
                <div className="lg:col-span-1">
                    <div className="bg-base-100 border border-base-200 p-6 rounded-3xl sticky top-28 shadow-xl">
                        <h2 className="text-xl font-bold mb-6">Order Summary</h2>
                        
                        <div className="space-y-4 mb-6">
                            <div className="flex justify-between text-gray-500">
                                <span>Subtotal</span>
                                <span>${cartTotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-500">
                                <span>Shipping</span>
                                <span className="text-success font-medium">Free</span>
                            </div>
                            <div className="border-t border-base-200 pt-4 flex justify-between items-center">
                                <span className="text-lg font-bold">Total</span>
                                <span className="text-2xl font-black text-primary">${cartTotal.toFixed(2)}</span>
                            </div>
                        </div>

                        <Link to="/checkout" className="btn btn-primary w-full btn-lg rounded-2xl normal-case gap-2 shadow-lg shadow-primary/20">
                            <FaCreditCard /> Checkout Now
                        </Link>

                        <div className="mt-6 text-center">
                            <Link to="/" className="text-sm link link-hover opacity-50">Continue Shopping</Link>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}

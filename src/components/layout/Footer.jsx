import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaShippingFast,
  FaShieldAlt,
  FaHeadset,
} from "react-icons/fa";
import { IoMailOutline } from "react-icons/io5";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      footerRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 85%",
        },
      }
    );
  }, []);

  return (
    <footer
      ref={footerRef}
      className="bg-neutral text-neutral-content pt-16"
    >
      <div className="container mx-auto px-6">

        {/* Service Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 border-b border-neutral-focus pb-12">

          <div className="flex items-center gap-4">
            <FaShippingFast className="text-primary text-3xl" />
            <div>
              <h4 className="font-bold text-white uppercase text-sm">
                Free Shipping
              </h4>
              <p className="text-xs opacity-60">On orders over $100</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <FaShieldAlt className="text-primary text-3xl" />
            <div>
              <h4 className="font-bold text-white uppercase text-sm">
                Secure Payment
              </h4>
              <p className="text-xs opacity-60">100% Protected Checkout</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <FaHeadset className="text-primary text-3xl" />
            <div>
              <h4 className="font-bold text-white uppercase text-sm">
                24/7 Support
              </h4>
              <p className="text-xs opacity-60">Dedicated Help Center</p>
            </div>
          </div>

        </div>

        {/* Main Links */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12">

          <div className="space-y-4">
            <h2 className="text-2xl font-black text-white">E-SHOP</h2>
            <p className="text-sm opacity-70">
              Your premium destination for the latest trends and quality goods.
            </p>

            <div className="flex gap-3">
              <a className="p-2 bg-neutral-focus rounded-lg hover:bg-primary transition-all">
                <FaFacebookF />
              </a>
              <a className="p-2 bg-neutral-focus rounded-lg hover:bg-primary transition-all">
                <FaInstagram />
              </a>
              <a className="p-2 bg-neutral-focus rounded-lg hover:bg-primary transition-all">
                <FaTwitter />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-white mb-6 uppercase text-xs tracking-widest">
              Shop
            </h3>
            <ul className="space-y-3 text-sm opacity-60">
              <li><a className="hover:text-primary">New Arrivals</a></li>
              <li><a className="hover:text-primary">Best Sellers</a></li>
              <li><a className="hover:text-primary">Promotions</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white mb-6 uppercase text-xs tracking-widest">
              Support
            </h3>
            <ul className="space-y-3 text-sm opacity-60">
              <li><a className="hover:text-primary">Contact Us</a></li>
              <li><a className="hover:text-primary">Returns Policy</a></li>
              <li><a className="hover:text-primary">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white mb-6 uppercase text-xs tracking-widest">
              Newsletter
            </h3>

            <div className="flex items-center gap-2 text-sm opacity-70 mb-4">
              <IoMailOutline size={20} className="text-primary" />
              <span>Subscribe for updates</span>
            </div>

            <input
              type="text"
              placeholder="email@example.com"
              className="input input-bordered input-sm w-full bg-neutral-focus border-none"
            />
          </div>

        </div>

        <div className="border-t border-neutral-focus py-8 text-center text-xs opacity-50">
          <p>© 2026 E-Shop. Built for Performance and Style.</p>
        </div>

      </div>
    </footer>
  );
}
import { useNavigate } from "react-router-dom";
import {
  FaArrowRight,
  FaStar,
  FaTruck,
  FaShieldHalved,
  FaRocket,
} from "react-icons/fa6";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className=" text-white">

      {/* HERO */}
      <section className="min-h-[90vh] flex flex-col items-center justify-center text-center px-4">
        
        <p className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-4">
          New Season 2026
        </p>

        <h1 className="text-5xl md:text-8xl font-black leading-tight tracking-tighter">
          Elevate Your <br />
          <span className="text-blue-500">Everyday Style</span>
        </h1>

        <p className="mt-6 max-w-xl text-gray-400 text-base md:text-lg">
          Minimal, premium and built for comfort. Discover clothing that defines
          your identity.
        </p>

        <button
          onClick={() => navigate("/shop")}
          className="mt-10 bg-blue-600 hover:bg-blue-700 text-white px-10 py-3 rounded-full flex items-center gap-2 transition"
        >
          Explore Shop <FaArrowRight />
        </button>
      </section>

      {/* FEATURES */}
      <section className="max-w-6xl mx-auto px-4 py-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {[
          { icon: <FaTruck />, title: "Fast Delivery" },
          { icon: <FaShieldHalved />, title: "Secure Payment" },
          { icon: <FaStar />, title: "Premium Quality" },
          { icon: <FaRocket />, title: "New Drops" },
        ].map((item, i) => (
          <div key={i} className="flex flex-col items-center gap-3">
            <div className="text-blue-500 text-2xl">{item.icon}</div>
            <p className="text-sm font-semibold text-gray-200">
              {item.title}
            </p>
          </div>
        ))}
      </section>

      {/* STORY */}
      <section className="bg-[#111827] py-24 px-4 rounded-2xl">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-black mb-6">
            Designed for Modern Living
          </h2>
          <p className="text-gray-400 leading-relaxed">
            We believe fashion should be simple, powerful, and long-lasting.
          </p>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="max-w-6xl mx-auto px-4 py-24">
        <h2 className="text-3xl md:text-5xl font-black text-center mb-12">
          What Customers Say
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            "Amazing quality and fit!",
            "Super fast delivery 🔥",
            "Premium feel at great price",
          ].map((text, i) => (
            <div
              key={i}
              className="p-6 bg-[#111827] border border-gray-700 rounded-2xl hover:border-blue-500 transition"
            >
              <div className="flex gap-1 text-yellow-400 mb-3">
                <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
              </div>
              <p className="text-gray-300">"{text}"</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-blue-900 to-black py-28 text-center px-4 rounded-2xl">
        <FaRocket className="mx-auto text-blue-400 text-4xl mb-6" />
        
        <h2 className="text-4xl md:text-6xl font-black mb-4">
          Join the Movement
        </h2>

        <p className="text-gray-400 max-w-md mx-auto">
          Get early access to new drops and exclusive offers.
        </p>

        <button
          onClick={() => navigate("/shop")}
          className="mt-8 bg-blue-600 hover:bg-blue-700 px-10 py-3 rounded-full transition"
        >
          Start Shopping
        </button>
      </section>

    </div>
  );
}
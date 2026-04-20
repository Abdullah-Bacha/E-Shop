import { useEffect, useRef } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import gsap from "gsap";

export default function Layout({ children }) {
  const mainRef = useRef(null); // Content ki animation ke liye reference

  // GSAP: Har page load par content halka sa niche se upar slide hoga (Fade-in effect)
  useEffect(() => {
    gsap.fromTo(
      mainRef.current,
      { opacity: 0, y: 20 }, // Shuruat mein hidden aur thora niche
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", delay: 0.2 } // Smooth entry
    );
  }, [children]); // 'children' change hone par animation dubara chalegi (Page transition)

  return (
    <div className="flex flex-col min-h-screen bg-base-50">
      {/* Fixed Navbar (taake content iske piche na jaye, padding-top ka khayal rakha hay) */}
      <Navbar />

      {/* Main Content Area */}
      <main 
        ref={mainRef} 
        className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8"
      >
        {/* 
          1. 'flex-grow' footer ko hamesha screen ke bottom par rakhta hay.
          2. 'container mx-auto' content ko center mein rakhta hay bare screens par.
          3. 'px-4 sm:px-8' mobile aur desktop ke mutabiq side spacing adjust karta hay.
        */}
        {children}
      </main>

      <Footer />
    </div>
  );
}

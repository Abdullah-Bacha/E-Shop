import { useState, useEffect, useRef } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock, FaSignInAlt, FaUserShield } from "react-icons/fa";
import gsap from "gsap";
import toast from "react-hot-toast";

export default function Login() {
  const { login, loading } = useAuth(); // Using 'loading' from updated Context
  const navigate = useNavigate();
  const formRef = useRef(null);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // GSAP: Entry animation for the login card
  useEffect(() => {
    gsap.fromTo(formRef.current,
      { opacity: 0, y: 50, scale: 0.9 },
      { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "back.out(1.7)" }
    );
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Please fill in all fields");
      gsap.to(formRef.current, { x: 10, duration: 0.1, repeat: 5, yoyo: true }); // Shake
      return;
    }

    const success = await login(email, password);

    if (success) {
      toast.success("Welcome back!");
      navigate("/shop");
    } else {
      toast.error("Invalid credentials");
      gsap.to(formRef.current, { x: 10, duration: 0.1, repeat: 5, yoyo: true }); // Shake
    }
  };

  return (
    <div className="min-h-[80vh] flex justify-center items-center px-4">
      <div
        ref={formRef}
        className="card w-full max-w-md p-8 shadow-2xl bg-base-100 border border-base-300 rounded-3xl"
      >
        {/* Header Icon */}
        <div className="flex flex-col items-center mb-8">
          <div className="bg-primary/10 p-4 rounded-full mb-4">
            <FaUserShield className="text-primary text-3xl" />
          </div>
          <h2 className="text-3xl font-black tracking-tight">Welcome Back</h2>
          <p className="text-sm text-gray-500">Enter your details to access your account</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          {/* Email Input */}
          <div className="relative">
            <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="email"
              placeholder="Email Address"
              className="input input-bordered w-full pl-12 rounded-xl bg-base-200/50 border-none focus:ring-2 focus:ring-primary"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password Input */}
          <div className="relative">
            <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="password"
              placeholder="Password"
              className="input input-bordered w-full pl-12 rounded-xl bg-base-200/50 border-none focus:ring-2 focus:ring-primary"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="text-right">
            <a href="#" className="text-xs link link-hover text-primary font-semibold">Forgot Password?</a>
          </div>

          {/* Login Button with Loading State */}
          <button
            disabled={loading}
            className={`btn btn-primary w-full rounded-xl normal-case text-lg gap-2 shadow-lg shadow-primary/20 ${loading ? 'loading' : ''}`}
          >
            {!loading && <FaSignInAlt />}
            {loading ? "Authenticating..." : "Login"}
          </button>
        </form>

        <div className="mt-8 text-center text-sm">
          <span className="opacity-50">Don't have an account?</span>{" "}
          <a href="#" className="font-bold text-primary link link-hover">Sign Up</a>
        </div>
      </div>
    </div>
  );
}

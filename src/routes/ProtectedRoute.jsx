import { useAuth } from "../context/AuthContext";
import { Navigate, useLocation } from "react-router-dom";
import { Loader2 } from "lucide-react"; // Or use a Spinner from react-icons

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  // 1. LOADING STATE: Prevents redirecting while checking localStorage
  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <Loader2 className="animate-spin text-primary" size={40} />
        <p className="text-sm font-bold tracking-widest opacity-50 uppercase">Securing Session...</p>
      </div>
    );
  }

  // 2. REDIRECT: Save the intended destination (state) so we can return after login
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}

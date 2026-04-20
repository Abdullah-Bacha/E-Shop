import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("eshop_user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [loading, setLoading] = useState(false);

  const login = async (email, password) => {
    setLoading(true);

    try {
      return new Promise((resolve) => {
        setTimeout(() => {
          const userData = {
            email,
            name: email.split("@")[0],
            token: "fake-jwt-token",
          };

          setUser(userData);
          localStorage.setItem("eshop_user", JSON.stringify(userData));

          setLoading(false);
          resolve(true);
        }, 800);
      });
    } catch (error) {
      setLoading(false);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("eshop_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
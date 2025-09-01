// Authcontext.jsx
import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [timeoutId, setTimeoutId] = useState(null);
  const [loading, setLoading] = useState(true); // <-- new state
  const navigate = useNavigate();

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
    resetTimeout();
  };

  const logout = async () => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser?.user_id) {
      try {
        await fetch("http://localhost:8000/auth/logout/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ user_id: storedUser.user_id }),
        });
      } catch (error) {
        console.error("Logout API failed:", error);
      }
    }

    setUser(null);
    localStorage.removeItem("user");
    clearTimeout(timeoutId);
    navigate("/login");
  };

  const resetTimeout = () => {
    if (timeoutId) clearTimeout(timeoutId);
    const id = setTimeout(() => {
      alert("Session timed out");
      logout();
    }, 60 * 60 * 1000);
    setTimeoutId(id);
  };

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      resetTimeout();
    }
    setLoading(false); // <-- mark initialization complete
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, resetTimeout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

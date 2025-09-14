import { createContext, useContext, useEffect, useState } from "react";

// Create context
const AuthContext = createContext();

// Hook to use AuthContext easily
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token") || null);

  // Load user info from localStorage on first render
  useEffect(() => {
    if (token) {
      const userId = localStorage.getItem("userId");
      setUser({ id: userId });
    }
  }, [token]);

  // Login function
  const login = (userData, authToken) => {
    localStorage.setItem("token", authToken);
    localStorage.setItem("userId", userData._id);
    setUser(userData);
    setToken(authToken);
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

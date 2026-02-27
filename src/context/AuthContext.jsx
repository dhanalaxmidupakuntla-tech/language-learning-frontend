import { createContext, useState, useEffect } from "react";
import {jwtDecode} from "jwt-decode";
import { loginUser, registerUser } from "../services/authService";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  // Load user from localStorage safely
  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (token && storedUser) {
      try {
        const decoded = jwtDecode(token);

        if (decoded.exp * 1000 > Date.now()) {
          setUser(JSON.parse(storedUser)); // ✅ FULL USER
        } else {
          logout();
        }
      } catch (error) {
        console.error("Error decoding token:", error);
        logout();
      }
    }
  }, []);

  const login = async (data) => {
    const res = await loginUser(data);

    // 🔥 IMPORTANT: Extract from res.data
    const { token, user } = res.data;

    if (!token || !user) {
      throw new Error("Invalid login response");
    }

    setUser(user);
    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("token", token);
  };

  const register = async (data) => {
    const res = await registerUser(data);
    return res;
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

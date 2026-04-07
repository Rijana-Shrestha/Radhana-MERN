import React, { createContext, useState, useContext, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem("token"));

  if (token) {
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  }

  useEffect(() => {
    if (token) {
      loadUser();
    } else {
      setLoading(false);
    }
  }, [token]);

  const loadUser = async () => {
    try {
      const { data } = await axios.get("/api/auth/profile");
      setUser(data.user);
    } catch (error) {
      logout();
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/auth/register",
        userData,
      );
      if (data.success) {
        localStorage.setItem("token", data.token);
        setToken(data.token);
        setUser(data);
        axios.defaults.headers.common["Authorization"] = `Bearer ${data.token}`;
        toast.success("Registration successful! Welcome to Radhana Art.");
        return true;
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
      return false;
    }
  };

  const login = async (email, password) => {
    try {
      const { data } = await axios.post("/api/auth/login", { email, password });
      if (data.success) {
        localStorage.setItem("token", data.token);
        setToken(data.token);
        setUser(data);
        axios.defaults.headers.common["Authorization"] = `Bearer ${data.token}`;
        toast.success(`Welcome back, ${data.firstName}!`);
        return true;
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Invalid credentials");
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
    delete axios.defaults.headers.common["Authorization"];
    toast.success("Logged out successfully");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: !!user,
        isAdmin: user?.role === "admin",
        register,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

import React, { createContext, useContext, useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [accounts, setAccounts] = useState([]);

  useEffect(() => {
    const storedUser = localStorage.getItem("nestfitUser");
    const storedAccounts = localStorage.getItem("nestfitAccounts");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    if (storedAccounts) {
      setAccounts(JSON.parse(storedAccounts));
    }
  }, []);

  const saveAccounts = (nextAccounts) => {
    localStorage.setItem("ShopHuBAccounts", JSON.stringify(nextAccounts));
    setAccounts(nextAccounts);
  };

  const login = (email, password) => {
    const account = accounts.find(
      (item) => item.email === email && item.password === password
    );
    if (!account) {
      return false;
    }

    const nextUser = { email };
    localStorage.setItem("ShopHuBUser", JSON.stringify(nextUser));
    setUser(nextUser);
    return true;
  };

  const signup = (email, password) => {
    const exists = accounts.some((item) => item.email === email);
    if (exists) {
      return false;
    }

    const nextAccounts = [...accounts, { email, password }];
    saveAccounts(nextAccounts);
    return true;
  };

  const logout = () => {
    localStorage.removeItem("nestfitUser");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
};

export const RequireAuth = ({ children }) => {
  const { user } = useAuth();
  const location = useLocation();
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return children;
};

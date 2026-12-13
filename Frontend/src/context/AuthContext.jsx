
import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return Boolean(localStorage.getItem("customerAccess"));
  });

  const login = (access, refresh) => {
    localStorage.setItem("customerAccess", access);
    localStorage.setItem("customerRefresh", refresh);
    setIsLoggedIn(true);
  };

  const logout = () => {
    localStorage.removeItem("customerAccess");
    localStorage.removeItem("customerRefresh");
    setIsLoggedIn(false);
  };

  return (
    <AuthContext.Provider
      value={{ isLoggedIn, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

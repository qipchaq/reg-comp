"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

type User = {
  email: string;
};

type AuthContextType = {
  user: User | null;
  login: (email: string, password: string, rememberMe: boolean) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
  isLoading: boolean;
};

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

const HARDCODED_CREDENTIALS = {
  email: "user@example.com",
  password: "password123",
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const login = (
    email: string,
    password: string,
    rememberMe: boolean
  ): boolean => {
    if (
      email === HARDCODED_CREDENTIALS.email &&
      password === HARDCODED_CREDENTIALS.password
    ) {
      setUser({ email });

      if (rememberMe) {
        localStorage.setItem("email", email);
        localStorage.setItem("password", password);
      }

      return true;
    }

    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("email");
    localStorage.removeItem("password");
  };

  useEffect(() => {
    const checkAuth = () => {
      const savedEmail = localStorage.getItem("email");
      const savedPassword = localStorage.getItem("password");

      if (savedEmail && savedPassword) {
        if (
          savedEmail === HARDCODED_CREDENTIALS.email &&
          savedPassword === HARDCODED_CREDENTIALS.password
        ) {
          setUser({ email: savedEmail });
        } else {
          localStorage.removeItem("email");
          localStorage.removeItem("password");
        }
      }
      setIsLoading(false);
    };

    checkAuth();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: !!user,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

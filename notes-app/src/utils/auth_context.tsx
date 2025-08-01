import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance, { setupAxiosInterceptors } from "./axiosInstance";

type AuthContextType = {
  token: string | null;
  isAuthenticated: boolean;
   
  login: (token: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

type AuthProviderProps = {
  children: ReactNode;
};

export const AuthProvider = ({ children }: AuthProviderProps) => {
  // Initialize state with token from localStorage if it exists
  const [token, setToken] = useState<string | null>(null);

  const isAuthenticated = !!token;

  const navigate = useNavigate();
  
 
   

  useEffect(() => {
    // Setup interceptors when provider mounts
    setupAxiosInterceptors(
      navigate,
      token, // Token getter function
      login // Token setter function
    );
  }, [navigate, token]);

  const login = (newToken: string) => {
    setToken(newToken);
  };

  const logout = () => {
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ token, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

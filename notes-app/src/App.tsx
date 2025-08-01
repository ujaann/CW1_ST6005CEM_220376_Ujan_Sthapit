import React, { useEffect } from "react";
import Home from "./pages/Home/Home";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";
import Login from "./pages/Login/Login";
import Signup from "./pages/Signup/Signup";
import { AuthProvider, useAuth } from "./utils/auth_context";
import NotFound from "./components/NotFound";
import { setupAxiosInterceptors } from "./utils/axiosInstance";

import OtpVerification from "./pages/OtpVerification/OtpVerification";

const AppContent = () => {
  const navigate = useNavigate();
  const { token, login } = useAuth();

  useEffect(() => {
    setupAxiosInterceptors(navigate, token, login);
  }, [navigate, token, login]);

  return (
    <Routes>
      <Route path="/dashboard" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/otp-verification" element={<OtpVerification />} />
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}

export default App;

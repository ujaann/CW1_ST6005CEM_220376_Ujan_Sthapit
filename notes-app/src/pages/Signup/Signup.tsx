import React, { useState, type FormEvent } from "react";
import Navbar from "../../components/Navbar/Navbar";
import { Link, useNavigate } from "react-router-dom";
import PasswordInput from "../../components/Input/PasswordInput";
import { validateEmail } from "../../utils/helper";
import axiosInstance from "../../utils/axiosInstance";
import { normalizeError } from "../../utils/error_type_guard";
import type { LoginApiResponse } from "../Login/login_response";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleSignUp = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name) {
      setError("Please enter your name");
      return;
    }
    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }
    if (!password) {
      setError("Please enter your password");
      return;
    }
    // Password strength validation (new)
    const passwordErrors = [];
    if (password.length < 8) passwordErrors.push("at least 8 characters");
    if (!/[A-Z]/.test(password)) passwordErrors.push("one uppercase letter");
    if (!/[a-z]/.test(password)) passwordErrors.push("one lowercase letter");
    if (!/[0-9]/.test(password)) passwordErrors.push("one number");
    if (!/[^A-Za-z0-9]/.test(password))
      passwordErrors.push("one special character");

    if (passwordErrors.length > 0) {
      setError(`Password must contain: ${passwordErrors.join(", ")}`);
      return;
    }
    setError(null);
    //TODO: signup api call
    try {
      const response = await axiosInstance.post<LoginApiResponse>(
        "/api/user/register",
        {
          email,
          fullName: name,
          password,
        }
      );
      // TypeScript now knows response.data is LoginApiResponse
      if (!response.data.error) {
        navigate("/otp-verification", { state: { email } });
      } else {
        // This shouldn't happen with status 200, but just in case
        setError(response.data.message);
      }
    } catch (error) {
      // Clean error handling with normalized errors
      const normalizedError = normalizeError(error);
      if (normalizedError.statusCode === 401) {
        setError("Unable to register");
      }
      setError(normalizedError.message);
      // Optional: Log detailed error for debugging
      // console.error("Register error:", {
      //   message: normalizedError.message,
      //   statusCode: normalizedError.statusCode,
      // });
    }
  };
  return (
    <>
      <Navbar
        userInfo={null}
        onSearchNote={() => {}}
        handleClearSearch={() => {}}
      />
      <div className="flex items-center justify-center mt-24">
        <div className="w-96 bg-white border border-slate-400 rounded-xl px-7 py-10">
          <form onSubmit={handleSignUp}>
            <h4 className="text-2xl mb-7">Signup</h4>
            <input
              type="text"
              placeholder="Name"
              className="input-box"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="text"
              placeholder="Email"
              className="input-box"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <PasswordInput
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={undefined}
            />
            {error && <p className="text-red-500 text-xs pb-1">{error}</p>}
            <button type="submit" className="btn-primary">
              Create Account
            </button>

            <p className="text-sm text-center mt-4">
              Already have an account?{" "}
              <Link to="/login" className="font-medium text-primary underline">
                Login
              </Link>
            </p>
          </form>
        </div>
      </div>
    </>
  );
};

export default Signup;

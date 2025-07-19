import React, { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import PasswordInput from "../../components/Input/PasswordInput";
import { validateEmail } from "../../utils/helper";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string|null>(null);

  async function handleLogin(e:FormEvent<HTMLFormElement> ) {
    e.preventDefault();
    if (!validateEmail(email)) {
      setError("PLease enter a valid email address.");
      return;
    }
    if (!password) {
      setError("Please enter the password")
      return;
    }
    setError(null);

    //TODO: CALL login api
  }
  return (
    <>
  
      <Navbar />
      <div className="flex items-center justify-center mt-24">
        <div className="w-96 bg-white border border-slate-400 rounded-xl px-7 py-10">
          <form onSubmit={handleLogin}>
            <h4 className="text-2xl mb-7">Login</h4>
            <input
              type="text"
              placeholder="Email"
              className="input-box"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
            />
            <PasswordInput
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={undefined}
            />
            {error && <p className="text-red-500 text-xs pb-1">{error}</p>}
            <button type="submit" className="btn-primary">
              Login
            </button>

            <p className="text-sm text-center mt-4">
              Not registered yet?{" "}
              <Link to="/signup" className="font-medium text-primary underline">
                Create an account
              </Link>
            </p>
          </form>
        </div>
      </div>
    </>
  );
};

export default Login;

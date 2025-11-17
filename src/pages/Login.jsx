import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();



  const handleLogin = () => {
    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (!savedUser) return alert("No user found. Please signup first!");

    if (email === savedUser.email && password === savedUser.password) {
      alert("Login successful!");
      localStorage.setItem("isLoggedIn", true);
      navigate("/") // optional
    } else {
      alert("Incorrect email or password");
    }
  };

  return (
    <div className="flex flex-col items-center gap-4 p-6">
      <input
        type="email"
        placeholder="Email"
        className="border px-3 py-2 rounded-md w-80"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        className="border px-3 py-2 rounded-md w-80"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        className="bg-black text-white px-4 py-2 rounded-md w-80"
        onClick={handleLogin}
      >
        Login
      </button>
      <Link to="/signup"><button className="bg-black-400">Sign Up</button></Link>
      {alert && <p className="text-red-500">Incorrect email or password</p>}
    </div>
  );
};

export default Login;
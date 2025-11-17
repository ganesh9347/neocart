import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = () => {
    if (!email || !password) return alert("Please fill all fields");

    // Save to localStorage
    const user = { email, password };
    localStorage.setItem("user", JSON.stringify(user));

    alert("Signup successful!");
    navigate("/login");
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
        onClick={handleSignup}
      >
        Signup
      </button>
    </div>
  );
};

export default Signup;

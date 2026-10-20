import React, { useState } from "react";
import { signup } from "../services/api";
import "./Signup.css";

function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSignup = async () => {
    if (!username || !password) {
      setMessage("Please enter username and password");
      return;
    }

    try {
      const data = await signup(username, password);

      if (data.message) {
        setMessage("Account created successfully! You can now login.");
        setUsername("");
        setPassword("");
      } else {
        setMessage(data.error || "Signup failed");
      }
    } catch (error) {
      setMessage("Unable to connect to server");
    }
  };

  return (
    <div className="signup-page">
      <div className="signup-card">

        <h1>🚀 Mini LeetCode</h1>

        <h2>Create Account</h2>

        <p className="signup-subtitle">
          Join Mini LeetCode and start coding
        </p>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleSignup}>
          Create Account
        </button>

        {message && (
          <p className="signup-message">
            {message}
          </p>
        )}

        <p className="login-link">
          Already have an account?{" "}
          <span onClick={() => (window.location.href = "/login")}>
            Login
          </span>
        </p>

      </div>
    </div>
  );
}

export default Signup;
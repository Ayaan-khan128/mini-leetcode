import React, { useState } from "react";
import { login } from "../services/api";
import { useNavigate } from "react-router-dom";
import "../Login.css";  // ✅ correct

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    const data = await login(username, password);

    if (data.token) {
      // ✅ STEP 6: store token HERE
      localStorage.setItem("token", data.token);
      alert("Login successful");
      navigate("/");
    } else {
      alert(data.error);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1 className="title">🚀 Mini LeetCode</h1>
        <p className="subtitle">Practice. Code. Improve.</p>

        <input
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>
        <p className="signup-link">
  Don't have an account?{" "}
  <span onClick={() => (window.location.href = "/signup")}>
    Sign Up
  </span>
</p>

        <p className="footer">Welcome back 👨‍💻</p>
      </div>
    </div>
  );
}

export default Login;
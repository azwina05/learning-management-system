import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import learningImg from "../assets/learning.jpg"; // make sure this file exists

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginUser = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/users/login", {
        email,
        password,
      });

      // save user
      localStorage.setItem("user", JSON.stringify(res.data.user));

      // go to courses page
      navigate("/courses");
    } catch {
      alert("Invalid email or password");
    }
  };

  return (
    <div className="auth-page">
      {/* LEFT SIDE */}
      <div className="auth-left">
        <h1>Welcome Back 👋</h1>
        <p>Login to continue your learning journey.</p>

        {/* IMAGE */}
        <img
          src={learningImg}
          alt="Learning"
          className="login-image"
        />
      </div>

      {/* RIGHT SIDE */}
      <div className="auth-card">
        <h2>Login</h2>

        <label>Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="main-btn" onClick={loginUser}>
          Login
        </button>

        <p>
          Don&apos;t have an account?{" "}
          <span onClick={() => navigate("/register")}>
            Register
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;
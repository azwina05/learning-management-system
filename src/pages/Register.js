import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import registerImg from "../assets/register.jpg"; // ✅ image import

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const registerUser = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/users/register", {
        name,
        email,
        password,
      });

      // ❌ removed alert (clean UI)
      navigate("/"); // go to login
    } catch {
      alert("Registration failed");
    }
  };

  return (
    <div className="auth-page">
      
      {/* LEFT SIDE */}
      <div className="auth-left">
        <h1>Create Account 🚀</h1>
        <p>Register and start learning from online courses.</p>

        {/* ✅ IMAGE */}
        <img
          src={registerImg}
          alt="Register"
          className="login-image"
        />
      </div>

      {/* RIGHT SIDE */}
      <div className="auth-card">
        <h2>Register</h2>

        <label>Name</label>
        <input
          type="text"
          placeholder="Enter your name"
          onChange={(e) => setName(e.target.value)}
        />

        <label>Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="main-btn" onClick={registerUser}>
          Register
        </button>

        <p>
          Already have an account?{" "}
          <span onClick={() => navigate("/")}>
            Login
          </span>
        </p>
      </div>
    </div>
  );
}

export default Register;
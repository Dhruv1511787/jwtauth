import React, { useState } from "react";
import { API } from "../api";
import "../Register.css";

function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState({ text: "", type: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/register", form);
      setMessage({
        text: "🎉 User registered successfully!",
        type: "success",
      });

      localStorage.setItem("token", res.data.token);

      // Redirect after short delay
      setTimeout(() => (window.location.href = "/"), 1500);
    } catch (err) {
      setMessage({
        text: err.response?.data?.message || "Registration failed ❌",
        type: "error",
      });
    }
  };

  return (
    <div className="register-container">
      <h2>Create Account ✨</h2>

      {/* ✅ Message will appear here */}
      {message.text && (
        <div className={`message-box ${message.type}`}>{message.text}</div>
      )}

      <p className="subtitle">Join us and start your journey</p>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <button type="submit">Register</button>
      </form>

      <p>
        Already have an account?{" "}
        <a href="/" className="login-link">
          Login
        </a>
      </p>
    </div>
  );
}

export default Register;

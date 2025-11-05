import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API } from "../api";
import "../Auth.css";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/login", form);
      setMessage(res.data.message || "Login Successful");
      setIsSuccess(true);
      localStorage.setItem("token", res.data.token);
      setTimeout(() => navigate("/profile"), 1000);
    } catch (err) {
      setMessage(err.response?.data?.message || "Invalid credentials");
      setIsSuccess(false);
    }
  };

  return (
    <div className="auth-container">
      <h2>Welcome Back 👋</h2>
      <p>Login to continue your journey</p>

      {message && (
        <p
          style={{
            color: isSuccess ? "green" : "red",
            marginTop: "-10px",
            marginBottom: "15px",
            fontWeight: "500",
            fontSize: "14px",
          }}
        >
          {message}
        </p>
      )}

      <form onSubmit={handleSubmit}>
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

        <button type="submit">Login</button>
      </form>

      <p>
        Don’t have an account?{" "}
        <a href="/register" className="register-link">
          Register
        </a>
      </p>
    </div>
  );
}

export default Login;

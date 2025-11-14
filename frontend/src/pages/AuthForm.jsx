// // frontend // src // Pages // AuthForm.jsx

import React, { useState } from "react";
import API from "../api";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

export default function AuthForm() {
  const [mode, setMode] = useState("login");
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const endpoint = mode === "login" ? "/auth/login" : "/auth/register";
    setError("");
    setMessage("");

    try {
      const res = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const text = await res.text();
      const data = JSON.parse(text);

      if (!res.ok) throw new Error(data.error || "Server error");

      if (mode === "register") {
        setMessage("Registration successful! Please login now.");
        setMode("login");
        return;
      }

      localStorage.setItem("token", data.token);
      window.location.reload();
    } catch (err) {
      console.error("Auth error:", err);
      setError(err.message);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md w-80">
        <h2 className="text-xl font-semibold mb-4 text-center">
          {mode === "login" ? "Login" : "Register"}
        </h2>

        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
        {message && <p className="text-green-500 text-sm mb-2">{message}</p>}

        {mode === "register" && (
          <input
            type="text"
            placeholder="Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full mb-2 p-2 border rounded"
            required
          />
        )}
        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="w-full mb-2 p-2 border rounded"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          className="w-full mb-4 p-2 border rounded"
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-500 hover:bg-blue-600 text-white p-2 rounded"
        >
          {mode === "login" ? "Login" : "Register"}
        </button>

        <p
          onClick={() => setMode(mode === "login" ? "register" : "login")}
          className="text-center text-sm text-blue-500 mt-3 cursor-pointer"
        >
          {mode === "login"
            ? "Don’t have an account? Register"
            : "Already have an account? Login"}
        </p>
      </form>
    </div>
  );
}

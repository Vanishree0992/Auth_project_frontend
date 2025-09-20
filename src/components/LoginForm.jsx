import React, { useState } from "react";
import axios from "../api/auth";

const LoginForm = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("login/", { username, password });

      // Store tokens
      localStorage.setItem("access_token", res.data.access);
      localStorage.setItem("refresh_token", res.data.refresh);

      // Show success message
      setSuccess("Login successful!");
      setError("");

      // Call parent callback if provided
      if (onLoginSuccess) onLoginSuccess();
    } catch (err) {
      setError("Invalid credentials");
      setSuccess("");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      data-testid="login-form"
      className="flex flex-col gap-4 p-6 bg-white shadow-lg rounded-lg w-full max-w-md mx-auto"
    >
      <h2 className="text-2xl font-bold text-indigo-600 mb-4 text-center">
        Login
      </h2>

      {/* Success message */}
      {success && (
        <p data-testid="success-message" className="text-green-500 text-center">
          {success}
        </p>
      )}

      {/* Error message */}
      {error && (
        <p data-testid="error-message" className="text-red-500 text-center">
          {error}
        </p>
      )}

      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        data-testid="username-input"
        className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-indigo-400"
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        data-testid="password-input"
        className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-indigo-400"
        required
      />
      <button
        type="submit"
        data-testid="login-button"
        className="bg-indigo-600 text-white p-2 rounded hover:bg-indigo-700 transition"
      >
        Login
      </button>
    </form>
  );
};

export default LoginForm;

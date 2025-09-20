import React, { useState } from "react";
import axios from "../api/auth";

const RegisterForm = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("register/", { username, email, password, password2 });
      setSuccess("Registration successful! You can now login.");
      setError("");
    } catch (err) {
      setError("Registration failed. Username or email may already exist.");
      setSuccess("");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      data-testid="register-form"
      className="flex flex-col gap-4 p-6 bg-white shadow-lg rounded-lg w-full max-w-md mx-auto"
    >
      <h2 className="text-2xl font-bold text-indigo-600 mb-4 text-center">
        Register
      </h2>

      {success && (
        <p data-testid="success-message" className="text-green-500 text-center">
          {success}
        </p>
      )}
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
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        data-testid="email-input"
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
      <input
        type="password"
        placeholder="Confirm Password"
        value={password2}
        onChange={(e) => setPassword2(e.target.value)}
        data-testid="confirm-password-input"
        className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-indigo-400"
        required
      />

      <button
        type="submit"
        data-testid="register-button"
        className="bg-indigo-600 text-white p-2 rounded hover:bg-indigo-700 transition"
      >
        Register
      </button>
    </form>
  );
};

export default RegisterForm;

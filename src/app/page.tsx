"use client";

import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const login = () => {
    if (email === "admin@gmail.com" && password === "1234") {
      setMessage("🎉 Login Successful!");
    } else {
      setMessage("❌ Invalid Credentials");
    }
  };

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>🔐 Login Page</h1>

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ padding: "10px", marginTop: "10px", display: "block" }}
      />

      <input
        placeholder="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ padding: "10px", marginTop: "10px", display: "block" }}
      />

      <button
        onClick={login}
        style={{ padding: "10px", marginTop: "20px" }}
      >
        Login
      </button>

      <h2 style={{ marginTop: "20px" }}>{message}</h2>
    </div>
  );
}
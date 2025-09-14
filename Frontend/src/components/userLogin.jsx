import React, { useState } from "react";
import api from "../api/axios";


const UserLogin = ({ setUser }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/v1/user/login", { email, password });
      console.log("Login response",res);
      if (res.data.success) {
        setUser(res.data.user);
        localStorage.setItem("token",res.data.token); // parent component me user state update
        setMessage(res.data.message);
      }
    } catch (error) {
      console.log("Login error",error);
      setMessage(error.response?.data?.message || "Server error");
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input 
          type="email" placeholder="Email" 
          value={email} onChange={e => setEmail(e.target.value)} required 
          className="login-input"
        />
        <input 
          type="password" placeholder="Password" 
          value={password} onChange={e => setPassword(e.target.value)} required 
          className="login-input"
        />
        <button type="submit">Login</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

export default UserLogin;

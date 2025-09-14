import React, { useState } from "react";
import api from "../api/axios";


const UserRegister = () => {
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/v1/user/register", { fullname, email, password });
      if (res.data.success) {
        setMessage(res.data.message);
        setFullname(""); setEmail(""); setPassword("");
      }
    } catch (error) {
      setMessage(error.response?.data?.message || "Server error");
    }
  };

  return (
    <div>
      <h2>Register</h2>
      <form onSubmit={handleRegister}>
        <input 
          type="text" placeholder="Full Name" 
          value={fullname} onChange={e => setFullname(e.target.value)} required 
          className="login-input"
        />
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
        <button type="submit">Register</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

export default UserRegister;

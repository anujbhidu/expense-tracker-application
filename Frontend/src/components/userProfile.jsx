import React, { useEffect, useState } from "react";
import api from "../api/axios";

const UserProfile = ({ user, setUser }) => {
  const [profile, setProfile] = useState(user || null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get("/v1/user/me", { withCredentials: true });
        if (res.data.success) setProfile(res.data.user);
      } catch (error) {
        setMessage(error.response?.data?.message || "Cannot fetch profile");
      }
    };
    fetchProfile();
  }, []);

  const handleLogout = async () => {
    try {
      await api.post("/v1/user/logout", {}, { withCredentials: true });
      setUser(null);
      setProfile(null);
    } catch (error) {
      setMessage("Logout failed",error);
    }
  };

  if (!user) return <p>Please login to see profile</p>;

  return (
    <div>
      <h2>Profile</h2>
      {profile && (
        <div>
          <p>Full Name: {profile.fullname}</p>
          <p>Email: {profile.email}</p>
        </div>
      )}
      <button onClick={handleLogout}>Logout</button>
      {message && <p>{message}</p>}
    </div>
  );
};

export default UserProfile;
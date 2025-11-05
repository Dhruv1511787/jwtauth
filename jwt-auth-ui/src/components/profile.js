import React, { useEffect, useState } from "react";
import { API } from "../api"; // your API file path
import "../profile.css"; // 👈 new CSS file for profile

function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login first!");
      window.location.href = "/login";
      return;
    }

    API.get("/profile", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => setUser(res.data.user))
      .catch((err) => {
        console.error(err);
        alert("Session expired, please login again.");
        localStorage.removeItem("token");
        window.location.href = "/login";
      });
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    alert("Logged out successfully!");
    window.location.href = "/";
  };

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h2>My Profile </h2>
        {user ? (
          <>
            <p>
              <strong>Email:</strong> {user.email}
            </p>
            <p>
              <strong>Session:</strong> Active ✅
            </p>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <p>Loading your profile...</p>
        )}
      </div>
    </div>
  );
}

export default Profile;

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import ApiService from "../services/ApiService";
import "../styles/Dashboard.css";

const UserDetails = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    ApiService.getUserById(id)
      .then((res) => setUser(res.data))
      .catch((err) => {
        console.error("Error fetching user details:", err);
        alert("Failed to load user details");
      });
  }, [id]);

  if (!user) {
    return <p style={{ textAlign: "center" }}>Loading user details...</p>;
  }

  return (
    <div className="admin-dashboard">
      <Sidebar />
      <div className="admin-dashboard-content">
        <Header title="User Details" />
        <div className="dashboard-body">
          <div className="user-details-card">
            <p><strong>ID:</strong> {user.id}</p>
            <p><strong>Username:</strong> {user.username}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>First Name:</strong> {user.firstname}</p>
            <p><strong>Last Name:</strong> {user.lastname}</p>
            <p><strong>Department:</strong> {user.department}</p>
            <p><strong>Role:</strong> {user.role?.roleName || "N/A"}</p>
            <p><strong>Status:</strong> {user.status}</p>
          </div>

          {/* Back Button */}
          <button
            onClick={() => navigate("/manage-users")}
            style={{
              marginTop: "20px",
              padding: "10px 20px",
              background: "#2c3e50",
              color: "#fff",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            ⬅ Back to Manage Users
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserDetails;

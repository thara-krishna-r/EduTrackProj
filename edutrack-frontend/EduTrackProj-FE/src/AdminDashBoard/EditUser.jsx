import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import ApiService from "../services/ApiService";
import "../styles/Dashboard.css";

const EditUser = () => {
  const { id } = useParams(); // userId from route
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    firstname: "",
    lastname: "",
    department: "",
    status: "",
    role: { roleName: "" },
  });

  // Fetch user details
  useEffect(() => {
    ApiService.getUserById(id)
      .then((res) => {
        console.log(res)
        setFormData(res.data);
         
      })
      .catch((err) => {
        console.error("Error fetching user:", err);
        alert("Failed to load user details");
      });
  }, [id]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    console.log(value)
    if (name === "roleName") {
      setFormData({
        ...formData,
        role: { ...formData.role, roleName: value },
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // Submit form
  const handleSubmit = (e) => {
    e.preventDefault();
    ApiService.updateUser(id, formData)
      .then(() => {
        alert(" User updated successfully!");
        navigate("/manage-users");
      })
      .catch((err) => {
        console.error("Error updating user:", err);
        alert(" Failed to update user");
      });
  };

  return (
    <div className="admin-dashboard">
      <Sidebar />
      <div className="admin-dashboard-content">
        <Header title="Edit User" />
        <div className="dashboard-body">
          <form className="edit-user-form" onSubmit={handleSubmit}>
            <label>Username</label>
            <input
              type="text"
              name="username"
              value={formData.username || ""}
              onChange={handleChange}
              required
            />

            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email || ""}
              onChange={handleChange}
              required
            />

            <label>First Name</label>
            <input
              type="text"
              name="firstname"
              value={formData.firstname || ""}
              onChange={handleChange}
              required
            />

            <label>Last Name</label>
            <input
              type="text"
              name="lastname"
              value={formData.lastname || ""}
              onChange={handleChange}
              required
            />

            <label>Department</label>
            <input
              type="text"
              name="department"
              value={formData.department || ""}
              onChange={handleChange}
            />

            <label>Status</label>
            <select
              name="status"
              value={formData.status || ""}
              onChange={handleChange}
            >
              <option value="ACTIVE">ACTIVE</option>
              <option value="INACTIVE">INACTIVE</option>
            </select>

            <label>Role</label>
            <input
              type="text"
              name="roleName"
              value={formData.role?.roleName || ""}
              onChange={handleChange}
              placeholder="Role Name (e.g. ADMIN, STUDENT)"
              required
            />

            <button type="submit" className="save-btn">
               Save Changes
            </button>
            <button
              type="button"
              className="cancel-btn"
              onClick={() => navigate("/manage-users")}
            >
               Cancel
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditUser;

import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import ApiService from "../services/ApiService";
import { useNavigate } from "react-router-dom";
import "../styles/Dashboard.css";

const UploadGuidelines = () => {
  const [file, setFile] = useState(null);
  const [description, setDescription] = useState("");
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
  if (!file) {
    alert("Please select a file first!");
    return;
  }

  const adminId = localStorage.getItem("adminId"); 
  if (!adminId) {
    alert("Admin not logged in!");
    return;
  }

  const formData = new FormData();
  formData.append("file", file);
  if (description) {
    formData.append("description", description);
  }

  try {
    await ApiService.uploadGuidelines(adminId, formData);
    alert("Guidelines uploaded successfully!");
    navigate("/adminDashboard"); // redirect after success
  } catch (error) {
    console.error("Upload failed", error);
    alert("Failed to upload guidelines. Check backend logs.");
  }
};


  

  return (
    <div className="admin-dashboard">
      <Sidebar />
      <div className="admin-dashboard-content">
        <Header title="Upload Guidelines" />
        <div className="dashboard-body">
          <div className="upload-box">
            <h3>Upload Project Guidelines</h3>

            <input
              type="file"
              onChange={handleFileChange}
              className="file-input"
            />

            <input
              type="text"
              placeholder="Enter description (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="desc-input"
            />

            <button className="upload-btn" onClick={handleUpload}>
              Upload
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadGuidelines;

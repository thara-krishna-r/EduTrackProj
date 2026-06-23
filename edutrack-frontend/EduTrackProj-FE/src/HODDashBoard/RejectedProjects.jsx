import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import HODService from "../services/HODService";
import "../styles/CommonComponents.css";

const RejectedProjects = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    HODService.getRejectedProjects()
      .then((res) => setProjects(res.data))
      .catch((err) => console.error("Error fetching rejected projects", err));
  }, []);

  return (
    <div className="monitor-projects">
      <Sidebar />
      <div className="monitor-projects-content">
        <Header title="Rejected Projects" />

        <div className="dashboard-body">
          <table className="users-table">
            <thead>
              <tr>
                <th>Project ID</th>
                <th>Title</th>
                <th>Student</th>
                <th>Status</th>
                <th>Rejection Date</th>
                <th>Comments</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((p) => (
                <tr key={p.projectId}>
                  <td>{p.projectId}</td>
                  <td>{p.projectTitle}</td>
                  <td>
                    {p.student
                      ? `${p.student.firstname} ${p.student.lastname}`
                      : "N/A"}
                  </td>
                  <td>{p.status}</td>
                  <td>
                    {p.approvalDate
                      ? new Date(p.approvalDate).toLocaleDateString()
                      : "—"}
                  </td>
                  <td>{p.comments || "—"}</td>
                </tr>
              ))}
              {projects.length === 0 && (
                <tr>
                  <td colSpan="6" style={{ textAlign: "center" }}>
                    No rejected projects found
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {/* ✅ Back button */}
          <div style={{ marginTop: "20px" }}>
            <button
              onClick={() => (window.location.href = "/hodDashboard")}
              style={{
                padding: "10px 20px",
                background: "#2c3e50",
                color: "#fff",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              ⬅ Go Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RejectedProjects;

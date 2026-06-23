import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import ApiService from "../services/ApiService";
import "../styles/Dashboard.css";

const PendingProjects = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    loadProjects();
  }, []);

  // ✅ Fetch pending projects
  const loadProjects = async () => {
    try {
      const res = await ApiService.getPendingProjects();
      setProjects(res.data);
    } catch (err) {
      console.error("Error fetching projects:", err);
    }
  };

  return (
    <div className="admin-dashboard">
      <Sidebar />
      <div className="admin-dashboard-content">
        <Header title="Pending Projects" />
        <div className="dashboard-body">
          {projects.length === 0 ? (
            <p style={{ textAlign: "center" }}>🎉 No pending projects!</p>
          ) : (
            <table className="users-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Project Title</th>
                  <th>Description</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((proj) => (
                  <tr key={proj.projectId}>
                    <td>
                      <strong>
                        {proj.student.firstname} {proj.student.lastname}
                      </strong>
                      <br />
                      <small>{proj.student.email}</small>
                    </td>
                    <td>{proj.projectTitle}</td>
                    <td>{proj.description}</td>
                    <td>{proj.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default PendingProjects;

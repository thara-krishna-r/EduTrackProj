import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import ProjectInChargeService from "../services/ProjectInChargeService";
import "../styles/Dashboard.css";

const MonitorProjects = () => {
  const [projects, setProjects] = useState([]);
  const [status, setStatus] = useState(""); // default filter

  useEffect(() => {
    loadProjects(status);
  }, [status]);

  const loadProjects = (selectedStatus) => {
    ProjectInChargeService.getProjectsByStatus(selectedStatus)
      .then((res) => setProjects(res.data))
      .catch((err) => console.error(err));
  };

  return (
    <div className="monitor-projects">
      <Sidebar />
      <div className="monitor-projects-content">
        <Header title="Monitor Projects" />
        <div className="dashboard-body">
          <h2 className="dashboard-title">Projects by Status</h2>

          {/* Status filter */}
          <div className="filter-bar">
            <label>Status: </label>
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="">All</option>
<option value="SUBMITTED">Submitted</option>
<option value="APPROVED_BY_INCHARGE">
  Approved By Incharge
</option>
<option value="GUIDE_ASSIGNED">
  Guide Assigned
</option>
<option value="REPORT_APPROVED">
  Report Approved
</option>
<option value="UNDER_HOD_REVIEW">
  Under HOD Review
</option>
<option value="APPROVED">
  Approved
</option>
<option value="REJECTED">
  Rejected
</option>
<option value="FEEDBACK_GIVEN">
  Feedback Given
</option>
            </select>
          </div>

          {/* Projects Table */}
          {projects.length === 0 ? (
            <p>
  No projects found
  {status ? ` for ${status} status` : ""}.
</p>
          ) : (
            <table className="users-table">
              <thead>
                <tr>
                  <th>Project Title</th>
                  <th>Student</th>
                  <th>Guide</th>
                  <th>Status</th>
                  <th>Submitted On</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((proj) => (
                  <tr key={proj.projectId}>
                    <td>{proj.projectTitle}</td>
                    <td>{proj.student?.firstname} {proj.student?.lastname}</td>
                    <td>{proj.guide ? `${proj.guide.firstname} ${proj.guide.lastname}` : "Not Assigned"}</td>
                    <td>{proj.status}</td>
                    <td>{proj.submissionDate ? new Date(proj.submissionDate).toLocaleDateString() : "-"}</td>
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

export default MonitorProjects;

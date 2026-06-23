import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import InternalGuideService from "../services/InternalGuideService";

const ApproveReports = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const guideId = localStorage.getItem("userId");
    if (!guideId) return;

    setLoading(true);
    InternalGuideService.getProjectsAssigned(guideId)
      .then((res) => {
        // filter only projects that are waiting for approval
        const pending = res.data.filter(
          (p) => p.status === "SUBMITTED" || p.status === "PENDING_REVIEW"
        );
        setProjects(pending);
      })
      .catch((err) => {
        console.error("Error fetching projects:", err);
        alert("Failed to fetch projects");
      })
      .finally(() => setLoading(false));
  }, []);

  const handleApprove = (projectId) => {
    InternalGuideService.approveReport(projectId)
      .then((res) => {
        alert(`Report approved for project: ${res.data.projectTitle}`);
        // update UI to remove approved project
        setProjects((prev) => prev.filter((p) => p.projectId !== projectId));
      })
      .catch((err) => {
        console.error("Error approving report:", err);
        alert("Failed to approve report");
      });
  };

  return (
    <div className="approve-reports">
      <Sidebar />
      <div className="approve-reports-content">
        <Header title="Approve Project Reports" />

        <div className="dashboard-body">
          {loading ? (
            <p>Loading...</p>
          ) : projects.length === 0 ? (
            <p>No reports pending approval</p>
          ) : (
            <table className="users-table">
              <thead>
                <tr>
                  <th>Project ID</th>
                  <th>Title</th>
                  <th>Student</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((p) => (
                  <tr key={p.projectId}>
                    <td>{p.projectId}</td>
                    <td>{p.projectTitle}</td>
                    <td>
                      {p.studentFirstName} {p.studentLastName}
                    </td>
                    <td>{p.status}</td>
                    <td>
                      <button
                        onClick={() => handleApprove(p.projectId)}
                        style={{
                          padding: "6px 12px",
                          background: "green",
                          color: "#fff",
                          border: "none",
                          borderRadius: "5px",
                          cursor: "pointer",
                        }}
                      >
                        ✅ Approve
                      </button>
                    </td>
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

export default ApproveReports;

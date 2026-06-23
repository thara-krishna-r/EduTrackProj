import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import InternalGuideService from "../services/InternalGuideService";

const ReviewProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState({});
  const [showFeedbackBox, setShowFeedbackBox] = useState(null);

  useEffect(() => {
    const guideId = localStorage.getItem("userId");
    if (!guideId) return;

    setLoading(true);
    InternalGuideService.getProjectsAssigned(guideId)
      .then((res) => setProjects(res.data))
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
        setProjects((prev) =>
          prev.map((p) =>
            p.projectId === projectId ? { ...p, status: "REPORT_APPROVED" } : p
          )
        );
      })
      .catch((err) => {
        console.error("Error approving report:", err);
        alert("Failed to approve report");
      });
  };

 const handleReject = (projectId) => {
  if (!feedback[projectId]?.trim()) {
    alert("Please enter feedback before rejecting.");
    return;
  }

  InternalGuideService.addFeedback(projectId, feedback[projectId])
    .then((res) => {
      alert(`Feedback submitted for project: ${res.data.projectTitle}`);
      setProjects((prev) =>
        prev.map((p) =>
          p.projectId === projectId
            ? { ...p, status: "FEEDBACK_GIVEN", comments: feedback[projectId] }
            : p
        )
      );
      setShowFeedbackBox(null);
    })
    .catch((err) => {
      console.error("Error rejecting project:", err);
      alert("Failed to submit feedback");
    });
};


  return (
    <div className="review-projects">
      <Sidebar />
      <div className="review-projects-content">
        <Header title="Review Project Submissions" />

        <div className="dashboard-body">
          {loading ? (
            <p>Loading...</p>
          ) : projects.length === 0 ? (
            <p>No projects available</p>
          ) : (
            <table className="users-table">
              <thead>
                <tr>
                  <th>Project ID</th>
                  <th>Title</th>
                  <th>Student</th>
                  <th>Status</th>
                  <th>Documents</th>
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
  {p.documentsLink ? (
    <a
      href={`http://localhost:8094/documents/project-file/${p.documentsLink}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      View Document
    </a>
  ) : (
    "—"
  )}
</td>
                    <td>
                      {p.status === "SUBMITTED" ||
                      p.status === "PENDING_REVIEW"|| p.status === "PENDING" ? (
                        <>
                          <button
                            onClick={() => handleApprove(p.projectId)}
                            style={{
                              padding: "6px 12px",
                              background: "green",
                              color: "#fff",
                              border: "none",
                              borderRadius: "5px",
                              cursor: "pointer",
                              marginRight: "5px",
                            }}
                          >
                            ✅ Approve
                          </button>
                          <button
                            onClick={() =>
                              setShowFeedbackBox(
                                showFeedbackBox === p.projectId ? null : p.projectId
                              )
                            }
                            style={{
                              padding: "6px 12px",
                              background: "red",
                              color: "#fff",
                              border: "none",
                              borderRadius: "5px",
                              cursor: "pointer",
                            }}
                          >
                            ❌ Reject
                          </button>

                          {showFeedbackBox === p.projectId && (
                            <div style={{ marginTop: "10px" }}>
                              <textarea
                                placeholder="Enter feedback..."
                                value={feedback[p.projectId] || ""}
                                onChange={(e) =>
                                  setFeedback((prev) => ({
                                    ...prev,
                                    [p.projectId]: e.target.value,
                                  }))
                                }
                                style={{
                                  width: "100%",
                                  height: "80px",
                                  marginBottom: "5px",
                                  padding: "5px",
                                }}
                              />
                              <button
                                onClick={() => handleReject(p.projectId)}
                                style={{
                                  padding: "6px 12px",
                                  background: "darkred",
                                  color: "#fff",
                                  border: "none",
                                  borderRadius: "5px",
                                  cursor: "pointer",
                                }}
                              >
                                Submit Feedback
                              </button>
                              <button
  className="assign-btn"
  onClick={() =>
    navigate(
      `/guide/projects/${p.projectId}`
    )
  }
>
  View Details
</button>
                            </div>
                          )}
                        </>
                      ) : p.status === "REPORT_APPROVED" ? (
                        <span style={{ color: "green" }}>✅ Approved</span>
                      ) : (
                        <span style={{ color: "orange" }}>
                          Feedback Given: {p.comments || "—"}
                        </span>
                      )}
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

export default ReviewProjects;

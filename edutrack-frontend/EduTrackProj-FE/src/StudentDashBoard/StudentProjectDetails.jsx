import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import ProjectApprovalList from "../components/ProjectApprovalList";

const StudentProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div
      style={{
        maxWidth: "1000px",
        margin: "0 auto",
        padding: "20px",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: "25px",
        }}
      >
        Project Approval History
      </h2>

      {/* Action Buttons */}
      <div
        style={{
          marginBottom: "20px",
          display: "flex",
          justifyContent: "center",
          gap: "10px",
        }}
      >
        <button
          className="save-btn"
          onClick={() => navigate("/studentDashboard")}
        >
          🏠 Dashboard
        </button>

        <button
          className="edit-btn"
          onClick={() => navigate("/mytasks")}
        >
          📋 My Tasks
        </button>
      </div>

      {/* Approval History */}
      <ProjectApprovalList projectId={id} />
    </div>
  );
};

export default StudentProjectDetails;
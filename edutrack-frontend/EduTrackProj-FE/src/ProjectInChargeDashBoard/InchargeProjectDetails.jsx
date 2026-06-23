import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ProjectApprovalList from "../components/ProjectApprovalList";
import ApprovalForm from "../components/ApprovalForm";
import ProjectApprovalService from "../services/ProjectApprovalService";
import "../styles/Dashboard.css";

const InchargeProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const inchargeId = localStorage.getItem("userId");

  const [projectStatus, setProjectStatus] = useState("LOADING...");

  useEffect(() => {
    ProjectApprovalService.getApprovalsByProject(id)
      .then((res) => {
        if (res.data.length > 0) {
          setProjectStatus(
            res.data[res.data.length - 1].approvalStatus || "SUBMITTED"
          );
        } else {
          setProjectStatus("SUBMITTED");
        }
      })
      .catch(() => setProjectStatus("SUBMITTED"));
  }, [id]);

  const handleApprovalSubmitted = (response) => {
    setProjectStatus(response.approvalStatus);
  };

  const getStatusClass = () => {
    switch (projectStatus) {
      case "APPROVED":
      case "APPROVED_BY_INCHARGE":
        return "status-approved";

      case "REJECTED":
        return "status-rejected";

      default:
        return "status-pending";
    }
  };

  return (
    <div className="project-details-page">

      <div className="project-details-card">

        <div className="project-header">

          <h2>Project Review</h2>

          <button
            className="details-btn"
            onClick={() => navigate("/project-in-chargeDashboard")}
          >
            ⬅ Back to Dashboard
          </button>

        </div>

        <div className="project-info">

          <p>
            <strong>Project ID:</strong> {id}
          </p>

          <p>
            <strong>Status:</strong>
            <span className={`status-badge ${getStatusClass()}`}>
              {projectStatus}
            </span>
          </p>

        </div>

      </div>

      <div className="project-section-card">
        
        <ProjectApprovalList projectId={id} />
      </div>

      <div className="project-section-card">
        <h3>Submit Your Decision</h3>

        <ApprovalForm
          projectId={id}
          approverId={inchargeId}
          onApprovalSubmitted={handleApprovalSubmitted}
        />
      </div>

    </div>
  );
};

export default InchargeProjectDetails;
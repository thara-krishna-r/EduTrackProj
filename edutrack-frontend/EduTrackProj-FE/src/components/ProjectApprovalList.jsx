import React, { useEffect, useState } from "react";
import ProjectApprovalService from "../services/ProjectApprovalService";
import "../styles/ProjectApproval.css"; // ✅ use your CSS file

const ProjectApprovalList = ({ projectId }) => {
  const [approvals, setApprovals] = useState([]);

  useEffect(() => {
    if (projectId) {
      ProjectApprovalService.getApprovalsByProject(projectId)
        .then((res) => setApprovals(res.data))
        .catch((err) => console.error("Error fetching approvals:", err));
    }
  }, [projectId]);

  const getStatusClass = (status) => {
    switch (status) {
      case "APPROVED_BY_INCHARGE":
        return "text-blue-600";
      case "APPROVED_BY_GUIDE":
        return "text-purple-600";
      case "FINAL_APPROVED":
        return "text-green-600 font-bold";
      case "REJECTED":
        return "text-red-600 font-bold";
      case "RESUBMISSION":
        return "text-orange-600";
      case "PENDING":
        return "text-gray-600 italic";
      case "COMPLETED":
        return "text-green-700 font-bold underline";
      default:
        return "text-gray-800";
    }
  };

  return (
    <div className="approval-history mt-4">
      <h3 className="text-lg font-semibold mb-2">Approval History</h3>
      {approvals.length === 0 ? (
        <p className="text-gray-500">No approvals yet.</p>
      ) : (
        <ul className="space-y-2">
          {approvals.map((a) => (
            <li
              key={a.approvalId}
              className="border p-3 rounded-md shadow-sm bg-gray-50 approval-card"
            >
              <p>
                <strong>Status:</strong>{" "}
                <span className={getStatusClass(a.approvalStatus)}>
                  {a.approvalStatus}
                </span>
              </p>
              <p>
                <strong>Approver:</strong> {a.approverName || "Unknown"}
              </p>
              <p>
                <strong>Comments:</strong> {a.comments}
              </p>
              <p>
                <strong>Date:</strong>{" "}
                {new Date(a.approvalDate).toLocaleString()}
              </p>
              <p>
                <strong>Next Stage:</strong> {a.nextStage}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ProjectApprovalList;

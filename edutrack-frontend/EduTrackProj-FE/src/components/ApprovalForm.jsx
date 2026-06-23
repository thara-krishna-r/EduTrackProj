import React, { useState } from "react";
import ProjectApprovalService from "../services/ProjectApprovalService";

const ApprovalForm = ({ projectId, approverId, onApprovalSubmitted }) => {
  const [status, setStatus] = useState("PENDING");
  const [comments, setComments] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const approvalData = {
      approverId: approverId,
      projectId: projectId,
      decision: status,
      comments: comments,
    };

    ProjectApprovalService.createApproval(approvalData)
      .then((res) => {
        alert("✅ Approval submitted successfully!");

        // 🔹 Inform parent (so it can update dashboard/project status)
        if (onApprovalSubmitted) {
          onApprovalSubmitted(res.data); // res.data contains approval + project status
        }

        // Reset form
        setComments("");
        setStatus("PENDING");
      })
      .catch((err) => {
        console.error("❌ Error submitting approval:", err);
        alert("Failed to submit approval.");
      });
  };

  return (
    <div className="mt-6 p-4 border rounded-md shadow-sm bg-white">
      <h3 className="text-lg font-semibold mb-3">Submit Approval</h3>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="block mb-1 font-medium">Status</label>
          <select
            className="w-full border px-2 py-1 rounded"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="PENDING">PENDING</option>
            <option value="APPROVED">APPROVED</option>
            <option value="REJECTED">REJECTED</option>
          </select>
        </div>

        <div>
          <label className="block mb-1 font-medium">Comments</label>
          <br />
          <textarea
  className="border px-2 py-1 rounded"
  value={comments}
  onChange={(e) => setComments(e.target.value)}
  placeholder="Enter your feedback..."
  style={{
    width: "500px",
    height: "150px"
  }}
/>
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default ApprovalForm;

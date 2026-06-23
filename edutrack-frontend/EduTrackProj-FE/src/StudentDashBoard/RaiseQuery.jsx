import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import StudentService from "../services/StudentService";
import "../styles/Dashboard.css";

const RaiseQuery = () => {
  const [queries, setQueries] = useState([]);
  const [newQuery, setNewQuery] = useState("");
  const [projectId, setProjectId] = useState(null);

  useEffect(() => {
    const studentId = localStorage.getItem("studentId");
    if (!studentId) {
      alert("Student not logged in!");
      return;
    }

    // Fetch student's project + queries
    StudentService.getProjects(studentId)
      .then((res) => {
        if (res.data.length > 0) {
          const proj = res.data[0]; // assuming one project per student
          setProjectId(proj.projectId);

          return StudentService.getQueries(proj.projectId);
        } else {
          throw new Error("No project found for student");
        }
      })
      .then((res) => setQueries(res.data))
      .catch((err) => console.error("Error loading queries:", err));
  }, []);

  const handleSubmitQuery = () => {
    if (!newQuery.trim()) {
      alert("Please enter your query!");
      return;
    }

    const queryData = {
      projectId,
      feedbackText: newQuery,
      studentId: localStorage.getItem("studentId"),
    };

    StudentService.raiseQuery(queryData)
      .then(() => {
        alert("Query submitted successfully!");
        setNewQuery("");
        return StudentService.getQueries(projectId);
      })
      .then((res) => setQueries(res.data))
      .catch((err) => console.error("Error submitting query:", err));
  };

  return (
    <div className="raise-query-container">
      <Sidebar />
      <div className="raise-query-content">
        <Header title="Raise Query" />
        <div className="raise-query-body">
          <h2 className="raise-query-title">Raise Queries to Project In-Charge</h2>

          {/* Input Box */}
          <div className="query-input-section">
            <textarea
              className="query-textarea"
              value={newQuery}
              onChange={(e) => setNewQuery(e.target.value)}
              placeholder="Type your query here..."

            />
            <br />
            <button className="submit-query-btn" onClick={handleSubmitQuery}>
              Submit Query
            </button>
          </div>

          {/* Queries List */}
          <h3 className="queries-heading">Your Queries</h3>
          {queries.length === 0 ? (
            <p className="no-queries">No queries yet.</p>
          ) : (
            <table className="queries-table">
              <thead>
                <tr>
                  <th>Query</th>
                  <th>Replies</th>
                  <th>Created On</th>
                </tr>
              </thead>
              <tbody>
                {queries.map((q) => (
                  <tr key={q.feedbackId}>
                    <td>{q.feedbackText}</td>
                    <td>
                     {q.replies && q.replies.length > 0 ? (
  q.replies.map((r, index) => (
    <p key={index} style={{ background: "#e6fff2", padding: "5px", borderRadius: "5px" }}>
       {r || "No reply text"}
    </p>
  ))
) : (
  <span>No reply yet</span>
)}

                    </td>
                    <td>
                      {q.createdAt
                        ? new Date(q.createdAt).toLocaleDateString()
                        : "-"}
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

export default RaiseQuery;

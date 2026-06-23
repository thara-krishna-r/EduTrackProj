import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import ProjectInChargeService from "../services/ProjectInChargeService";
import "../styles/CommonComponents.css";

const QueriesDashboard = () => {
  const [queries, setQueries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [replyText, setReplyText] = useState({}); // store reply per query

  useEffect(() => {
    ProjectInChargeService.getAllQueries()
      .then((res) => {
        setQueries(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching queries:", err);
        setLoading(false);
      });
  }, []);

  const handleReply = (queryId) => {
  const facultyId = localStorage.getItem("facultyId");
  if (!replyText[queryId] || !replyText[queryId].trim()) {
    alert("Reply cannot be empty!");
    return;
  }

  ProjectInChargeService.replyToQuery(queryId, facultyId, replyText[queryId])
    .then(() => {
      alert("Reply submitted!");
      setReplyText({ ...replyText, [queryId]: "" });
      window.location.reload();
    })
    .catch((err) => console.error("Error submitting reply:", err));
};


  return (
    <div className="queries-page">
      <Sidebar />
      <div className="queries-content">
        <Header title="Student Queries" />

        {loading ? (
          <p>Loading queries...</p>
        ) : queries.length === 0 ? (
          <p>No queries raised yet.</p>
        ) : (
          <table className="users-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Email</th>
                <th>Query</th>
                <th>Replies</th>
                <th>Reply</th>
              </tr>
            </thead>
            <tbody>
              {queries.map((q) => (
                <tr key={q.id}>
                  <td>{q.studentName}</td>
                  <td>{q.studentEmail}</td>
                  <td>{q.feedbackText}</td>
                  <td>
                    {q.replies && q.replies.length > 0 ? (
                      q.replies.map((r, index) => (
                        <p key={index}> {r}</p>
                      ))
                    ) : (
                      <span>No reply yet</span>
                    )}
                  </td>
                  <td>
                    <textarea
                      value={replyText[q.id] || ""}
                      onChange={(e) =>
                        setReplyText({ ...replyText, [q.id]: e.target.value })
                      }
                      placeholder="Write reply..."
                    />
                    <button onClick={() => handleReply(q.id)}>Send Reply</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default QueriesDashboard;

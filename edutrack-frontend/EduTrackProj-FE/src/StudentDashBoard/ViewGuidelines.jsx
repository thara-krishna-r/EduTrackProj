import React, { useEffect, useState } from "react";
import StudentService from "../services/StudentService";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

const ViewGuidelines = () => {
  const [guidelines, setGuidelines] = useState([]);

  useEffect(() => {
    StudentService.getGuidelines()
      .then((res) => {
        console.log("📂 Guidelines fetched:", res.data); // ✅ Debug log
        setGuidelines(res.data);
      })
      .catch((err) => console.error("Error fetching guidelines:", err));
  }, []);

  return (
    <div className="student-dashboard">
  <Sidebar />

  <div className="student-dashboard-content">
        <Header title="Project Guidelines" />
        <div className="dashboard-body">
          <h2>Available Guidelines</h2>
          {guidelines.length === 0 ? (
            <p>No guidelines uploaded yet.</p>
          ) : (
            <table className="users-table">
              <thead>
                <tr>
                  <th>Version</th>
                  <th>Description</th>
                  <th>Uploaded On</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {guidelines.map((g) => (
                  <tr key={g.versionId}>
                    <td>{g.versionNo}</td>
                    <td>{g.description || "No description"}</td>
                    <td>{new Date(g.uploadDate).toLocaleDateString()}</td>
                    <td>
                      <a
                        href={`http://localhost:8094/documents/preview/${g.versionId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="view-btn"
                      >
                         View
                      </a>
                      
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

export default ViewGuidelines;

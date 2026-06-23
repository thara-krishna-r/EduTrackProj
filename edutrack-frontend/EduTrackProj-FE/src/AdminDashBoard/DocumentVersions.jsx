import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import ApiService from "../services/ApiService";
import "../styles/Dashboard.css";

const DocumentVersion = () => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDocuments();
  }, []);

  const loadDocuments = async () => {
    try {
      const response = await ApiService.getAllDocumentVersions();
      setDocuments(response.data);
    } catch (error) {
      console.error("Error loading document versions:", error);
      alert("Failed to load document versions");
    } finally {
      setLoading(false);
    }
  };

  const previewDocument = (id) => {
    window.open(`http://localhost:8094/documents/preview/${id}`, "_blank");
  };

  const downloadDocument = (id) => {
    window.open(`http://localhost:8094/documents/download/${id}`, "_blank");
  };

  return (
    <div className="admin-dashboard">
      <Sidebar />

      <div className="admin-dashboard-content">
        <Header title="Document Versions" />

        <div className="dashboard-body">
          <h2 className="dashboard-title">Document Version History</h2>

          {loading ? (
            <p>Loading documents...</p>
          ) : documents.length === 0 ? (
            <p>No document versions found.</p>
          ) : (
            <div className="table-container">
              <table className="users-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Document Name</th>
                    <th>Version</th>
                    <th>Project</th>
                    <th>Uploaded By</th>
                    <th>Description</th>
                    <th>Upload Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {documents.map((doc) => (
                    <tr key={doc.versionId}>
                      <td>{doc.versionId}</td>

                      <td>{doc.docName}</td>

                      <td>v{doc.versionNo}</td>

                      <td>
                        {doc.projectName
                          ? doc.projectName
                          : "General Document"}
                      </td>

                      <td>{doc.uploadedByName}</td>

                      <td>{doc.description}</td>

                      <td>
                        {new Date(doc.uploadDate).toLocaleString()}
                      </td>

                      <td>
                        <button
                          className="details-btn"
                          onClick={() =>
                            previewDocument(doc.versionId)
                          }
                        >
                          Preview
                        </button>

                        <button
                          className="edit-btn"
                          onClick={() =>
                            downloadDocument(doc.versionId)
                          }
                        >
                          Download
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DocumentVersion;
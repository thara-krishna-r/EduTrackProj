import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import ApiService from "../services/ApiService";
import "../styles/Dashboard.css";

const ExternalCollaborator = () => {
  const [projectId, setProjectId] = useState("");
  const [collaborators, setCollaborators] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organization: "",
    role: "",
    comments: "",
  });

  const loadCollaborators = async () => {
    if (!projectId) {
      setCollaborators([]);
      return;
    }

    try {
      const res =
        await ApiService.getCollaboratorsByProject(
          projectId
        );

      console.log("Project ID:", projectId);
      console.log("Response Data:", res.data);

      const data = Array.isArray(res.data)
        ? res.data
        : res.data
        ? [res.data]
        : [];

      setCollaborators(data);
    } catch (error) {
      console.error(
        "Error loading collaborators:",
        error
      );
      setCollaborators([]);
      alert("Failed to load collaborators");
    }
  };

  useEffect(() => {
    loadCollaborators();
  }, [projectId]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleAddCollaborator = async (e) => {
    e.preventDefault();

    if (!projectId) {
      alert("Enter Project ID");
      return;
    }

    try {
      await ApiService.addCollaborator(
        projectId,
        formData
      );

      alert(
        "Collaborator added successfully"
      );

      setFormData({
        name: "",
        email: "",
        organization: "",
        role: "",
        comments: "",
      });

      await loadCollaborators();
    } catch (error) {
      console.error(error);
      alert(
        "Failed to add collaborator"
      );
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete =
      window.confirm(
        "Delete this collaborator?"
      );

    if (!confirmDelete) return;

    try {
      await ApiService.deleteCollaborator(
        id
      );

      alert("Collaborator deleted");

      await loadCollaborators();
    } catch (error) {
      console.error(error);
      alert("Delete failed");
    }
  };

  return (
    <div className="admin-dashboard">
      <Sidebar />

      <div className="admin-dashboard-content">
        <Header title="External Collaborators" />

        <div className="dashboard-body">
          <h2 className="dashboard-title">
            Manage External Collaborators
          </h2>

          {/* Project Selection */}
          <div className="edit-user-form">
            <label>Project ID</label>

            <input
              type="number"
              value={projectId}
              onChange={(e) =>
                setProjectId(
                  e.target.value
                )
              }
              placeholder="Enter Project ID"
            />
          </div>

          <br />

          {/* Add Collaborator Form */}
          <form
            className="edit-user-form"
            onSubmit={
              handleAddCollaborator
            }
          >
            <label>Name</label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <label>Email</label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label>Organization</label>

            <input
              type="text"
              name="organization"
              value={
                formData.organization
              }
              onChange={handleChange}
              required
            />

            <label>Role</label>

            <input
              type="text"
              name="role"
              value={formData.role}
              onChange={handleChange}
              placeholder="Industry Mentor / Reviewer"
            />

            <label>Comments</label>

            <textarea
              rows="4"
              name="comments"
              value={formData.comments}
              onChange={handleChange}
              required
            />

            <button
              type="submit"
              className="save-btn"
            >
              Add Collaborator
            </button>
          </form>

          <br />

          {/* Collaborator Table */}
          <div className="table-container">
            <table className="users-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Organization</th>
                  <th>Role</th>
                  <th>Comments</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {!projectId ? (
                  <tr>
                    <td
                      colSpan="8"
                      style={{
                        textAlign:
                          "center",
                      }}
                    >
                      Enter Project ID to
                      view collaborators
                    </td>
                  </tr>
                ) : collaborators.length >
                  0 ? (
                  collaborators.map(
                    (collab) => (
                      <tr
                        key={
                          collab.collaboratorId
                        }
                      >
                        <td>
                          {
                            collab.collaboratorId
                          }
                        </td>

                        <td>
                          {collab.name}
                        </td>

                        <td>
                          {collab.email}
                        </td>

                        <td>
                          {
                            collab.organization
                          }
                        </td>

                        <td>
                          {collab.role}
                        </td>

                        <td>
                          {
                            collab.comments
                          }
                        </td>

                        <td>
                          {collab.createdAt
                            ? new Date(
                                collab.createdAt
                              ).toLocaleString()
                            : "-"}
                        </td>

                        <td>
                          <button
                            className="delete-btn"
                            onClick={() =>
                              handleDelete(
                                collab.collaboratorId
                              )
                            }
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    )
                  )
                ) : (
                  <tr>
                    <td
                      colSpan="8"
                      style={{
                        textAlign:
                          "center",
                      }}
                    >
                      No collaborators
                      found for Project ID{" "}
                      {projectId}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExternalCollaborator;
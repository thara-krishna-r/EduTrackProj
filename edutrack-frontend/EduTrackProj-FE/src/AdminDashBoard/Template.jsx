import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import ApiService from "../services/ApiService";
import "../styles/Dashboard.css";

const Template = () => {
  const [templates, setTemplates] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    file: null,
  });

  const userId = 1; // Replace with logged-in admin id

  useEffect(() => {
    loadTemplates();
  }, []);

  const loadTemplates = async () => {
    try {
      const res = await ApiService.getAllTemplates();
      setTemplates(res.data);
    } catch (error) {
      console.error(error);
      alert("Failed to load templates");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleFileChange = (e) => {
    setFormData({
      ...formData,
      file: e.target.files[0],
    });
  };

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!formData.file) {
      alert("Please select a file");
      return;
    }

    try {
      const data = new FormData();

      data.append("name", formData.name);
      data.append("description", formData.description);
      data.append("file", formData.file);

      await ApiService.uploadTemplate(userId, data);

      alert("Template uploaded successfully");

      setFormData({
        name: "",
        description: "",
        file: null,
      });

      loadTemplates();
    } catch (error) {
      console.error(error);
      alert("Failed to upload template");
    }
  };

  const handleDelete = async (templateId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this template?"
    );

    if (!confirmDelete) return;

    try {
      await ApiService.deleteTemplate(userId, templateId);

      alert("Template deleted successfully");

      loadTemplates();
    } catch (error) {
      console.error(error);
      alert("Failed to delete template");
    }
  };

  const handleDownload = (templateId) => {
    window.open(
      `http://localhost:8094/templates/download/${templateId}`,
      "_blank"
    );
  };

  return (
    <div className="admin-dashboard">
      <Sidebar />

      <div className="admin-dashboard-content">
        <Header title="Templates" />

        <div className="dashboard-body">
          <h2 className="dashboard-title">
            Manage Templates
          </h2>

          {/* Upload Template Form */}
          <form
            className="edit-user-form"
            onSubmit={handleUpload}
          >
            <label>Template Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              required
            />

            <label>Select Template File</label>
            <input
              type="file"
              onChange={handleFileChange}
              required
            />

            <button
              type="submit"
              className="save-btn"
            >
              Upload Template
            </button>
          </form>

          <br />

          {/* Template Table */}
          <div className="table-container">
            <table className="users-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Description</th>
                  <th>Created</th>
                  <th>Updated</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {templates.length > 0 ? (
                  templates.map((template) => (
                    <tr key={template.templateId}>
                      <td>{template.templateId}</td>

                      <td>{template.templateName}</td>

                      <td>
                        {template.templateDescription}
                      </td>

                      <td>
                        {template.createdAt
                          ? new Date(
                              template.createdAt
                            ).toLocaleString()
                          : "-"}
                      </td>

                      <td>
                        {template.updatedAt
                          ? new Date(
                              template.updatedAt
                            ).toLocaleString()
                          : "-"}
                      </td>

                      <td>
                        <button
                          className="save-btn"
                          onClick={() =>
                            handleDownload(
                              template.templateId
                            )
                          }
                          style={{ marginRight: "10px" }}
                        >
                          Download
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() =>
                            handleDelete(
                              template.templateId
                            )
                          }
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="6"
                      style={{ textAlign: "center" }}
                    >
                      No templates found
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

export default Template;
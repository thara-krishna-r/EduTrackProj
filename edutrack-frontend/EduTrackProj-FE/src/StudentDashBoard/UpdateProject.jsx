import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import StudentService from "../services/StudentService";
import "../styles/Dashboard.css"; // ✅ import new CSS

const UpdateProject = () => {
  const { studentId, projectId } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);

  // ✅ Load project details on mount
  useEffect(() => {
    StudentService.getProjectById(studentId, projectId)
      .then((res) => {
        setTitle(res.data.projectTitle);
        setDescription(res.data.description);
      })
      .catch((err) => console.error("Error fetching project:", err));
  }, [studentId, projectId]);

  // ✅ Handle form submit
  const handleUpdate = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("projectTitle", title);
    formData.append("description", description);
    if (file) formData.append("file", file);

    try {
      await StudentService.updateProject(studentId, projectId, formData);
      alert("✅ Project updated successfully!");
      navigate("/studentDashboard");
    } catch (err) {
      console.error("Error updating project:", err);
      alert("❌ Failed to update project.");
    }
  };

  return (
    <div className="update-project-container">
      <div className="update-project-card">
        <form onSubmit={handleUpdate} className="update-form">
          <h1 className="update-title">✏️ Update Project</h1>

          <label>Project Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <label>Project Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          ></textarea>

          <label>Upload New File (optional)</label>
          <input type="file" onChange={(e) => setFile(e.target.files[0])} />

          <button type="submit" className="btn-submit">
            💾 Update Project
          </button>

        </form>
      </div>
    </div>
  );
};

export default UpdateProject;

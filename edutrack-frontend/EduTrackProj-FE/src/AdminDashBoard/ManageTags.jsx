import React, { useState, useEffect } from "react";
import ApiService from "../services/ApiService";
import { useNavigate } from "react-router-dom";
import "../styles/ManageTags.css";

const ManageTags = () => {
  const [tags, setTags] = useState([]);
  const [tagName, setTagName] = useState("");
  const [tagDescription, setTagDescription] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    loadTags();
  }, []);

  const loadTags = async () => {
    const res = await ApiService.getAllTags();
    setTags(res.data);
  };

  const handleAddTag = async (e) => {
    e.preventDefault();
    if (!tagName) return;
    await ApiService.addTag({ tagName, tagDescription });
    setTagName("");
    setTagDescription("");
    loadTags();
  };

  const handleDeleteTag = async (id) => {
    if (window.confirm("Are you sure you want to delete this tag?")) {
      await ApiService.deleteTag(id);
      loadTags();
    }
  };

  return (
    <div className="manage-tags-container">
      <div className="manage-tags-header">
        <h2>Manage Tags</h2>
        <button className="back-btn" onClick={() => navigate("/adminDashboard")}>
           Back to Dashboard
        </button>
      </div>

      <form className="tag-form" onSubmit={handleAddTag}>
        <input
          type="text"
          placeholder="Tag Name"
          value={tagName}
          onChange={(e) => setTagName(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Tag Description"
          value={tagDescription}
          onChange={(e) => setTagDescription(e.target.value)}
        />
        <button type="submit"> Add Tag</button>
      </form>

      <h3 className="tag-list-title">Existing Tags</h3>
      <ul className="tag-list">
        {tags.map((t) => (
          <li key={t.tagId}>
            <span className="tag-name">{t.tagName}</span> — {t.tagDescription}
            <button
              className="delete-btn"
              onClick={() => handleDeleteTag(t.tagId)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ManageTags;

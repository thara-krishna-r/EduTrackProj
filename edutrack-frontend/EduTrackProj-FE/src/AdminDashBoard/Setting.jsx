import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import ApiService from "../services/ApiService";
import "../styles/Dashboard.css";

const Settings = () => {
  const [settings, setSettings] = useState([]);

  const [formData, setFormData] = useState({
    key: "",
    value: "",
    description: "",
  });

  const userId = 1; // Replace with logged-in user

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const response = await ApiService.getAllSettings();
      setSettings(response.data);
    } catch (error) {
      console.error(error);
      alert("Failed to load settings");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();

    try {
      await ApiService.saveOrUpdateSetting(
        userId,
        formData.key,
        formData.value,
        formData.description
      );

      alert("Setting saved successfully");

      setFormData({
        key: "",
        value: "",
        description: "",
      });

      loadSettings();
    } catch (error) {
      console.error(error);
      alert("Failed to save setting");
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this setting?"
    );

    if (!confirmDelete) return;

    try {
      await ApiService.deleteSetting(userId, id);

      alert("Setting deleted");

      loadSettings();
    } catch (error) {
      console.error(error);
      alert("Failed to delete setting");
    }
  };

  return (
    <div className="admin-dashboard">
      <Sidebar />

      <div className="admin-dashboard-content">
        <Header title="Settings" />

        <div className="dashboard-body">
          <h2 className="dashboard-title">
            System Settings
          </h2>

          {/* Setting Form */}
          <form
            className="edit-user-form"
            onSubmit={handleSave}
          >
            <label>Setting Key</label>
            <input
              type="text"
              name="key"
              value={formData.key}
              onChange={handleChange}
              placeholder="max_team_size"
              required
            />

            <label>Setting Value</label>
            <input
              type="text"
              name="value"
              value={formData.value}
              onChange={handleChange}
              placeholder="4"
              required
            />

            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="3"
              required
            />

            <button
              type="submit"
              className="save-btn"
            >
              Save Setting
            </button>
          </form>

          <br />

          {/* Settings Table */}
          <div className="table-container">
            <table className="users-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Key</th>
                  <th>Value</th>
                  <th>Description</th>
                  <th>Created</th>
                  <th>Updated</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {settings.length > 0 ? (
                  settings.map((setting) => (
                    <tr key={setting.settingId}>
                      <td>{setting.settingId}</td>

                      <td>{setting.settingKey}</td>

                      <td>{setting.settingValue}</td>

                      <td>{setting.settingDescription}</td>

                      <td>
                        {setting.createdAt
                          ? new Date(
                              setting.createdAt
                            ).toLocaleString()
                          : "-"}
                      </td>

                      <td>
                        {setting.updatedAt
                          ? new Date(
                              setting.updatedAt
                            ).toLocaleString()
                          : "-"}
                      </td>

                      <td>
                        <button
                          className="delete-btn"
                          onClick={() =>
                            handleDelete(
                              setting.settingId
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
                      colSpan="7"
                      style={{ textAlign: "center" }}
                    >
                      No settings found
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

export default Settings;
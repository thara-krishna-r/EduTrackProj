import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import ApiService from "../services/ApiService";
import "../styles/Dashboard.css";

const AssignRoles = () => {
  const [roles, setRoles] = useState([]);

  const [role, setRole] = useState({
    roleName: "",
    roleDescription: "",
  });

  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadRoles();
  }, []);

  const loadRoles = async () => {
    try {
      const res = await ApiService.getAllRoles();
      setRoles(res.data);
    } catch (error) {
      console.error(error);
      alert("Failed to load roles");
    }
  };

  const handleChange = (e) => {
    setRole({
      ...role,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setRole({
      roleName: "",
      roleDescription: "",
    });

    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await ApiService.updateRole(editingId, role);

        alert("Role updated successfully");
      } else {
        await ApiService.addRole(role);

        alert("Role added successfully");
      }

      resetForm();
      loadRoles();
    } catch (error) {
      console.error(error);
      alert("Operation failed");
    }
  };

  const handleEdit = (selectedRole) => {
    setRole({
      roleName: selectedRole.roleName,
      roleDescription: selectedRole.roleDescription,
    });

    setEditingId(selectedRole.roleId);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this role?"
    );

    if (!confirmDelete) return;

    try {
      await ApiService.deleteRole(id);

      alert("Role deleted successfully");

      loadRoles();
    } catch (error) {
      console.error(error);
      alert(
        "Cannot delete role. It may already be assigned to users."
      );
    }
  };

  return (
    <div className="admin-dashboard">
      <Sidebar />

      <div className="admin-dashboard-content">
        <Header title="Manage Roles" />

        <div className="dashboard-body">

          <h2 className="dashboard-title">
            {editingId ? "Edit Role" : "Create New Role"}
          </h2>

          <form
            className="edit-user-form"
            onSubmit={handleSubmit}
          >
            <label>Role Name</label>

            <input
              type="text"
              name="roleName"
              placeholder="HOD"
              value={role.roleName}
              onChange={handleChange}
              required
            />

            <label>Role Description</label>

            <textarea
              rows="4"
              name="roleDescription"
              placeholder="Head of Department"
              value={role.roleDescription}
              onChange={handleChange}
              required
            />

            <div
              style={{
                display: "flex",
                gap: "10px",
                marginTop: "15px",
              }}
            >
              <button
                type="submit"
                className="save-btn"
              >
                {editingId
                  ? "Update Role"
                  : "Add Role"}
              </button>

              {editingId && (
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={resetForm}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          <br />

          <h2 className="dashboard-title">
            Existing Roles
          </h2>

          <div className="table-container">
            <table className="users-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Role Name</th>
                  <th>Description</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {roles.length > 0 ? (
                  roles.map((r) => (
                    <tr key={r.roleId}>
                      <td>{r.roleId}</td>

                      <td>{r.roleName}</td>

                      <td>{r.roleDescription}</td>

                      <td>
                        <button
                          className="edit-btn"
                          onClick={() =>
                            handleEdit(r)
                          }
                        >
                          Edit
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() =>
                            handleDelete(
                              r.roleId
                            )
                          }
                          style={{
                            marginLeft: "8px",
                          }}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="4"
                      style={{
                        textAlign: "center",
                      }}
                    >
                      No roles found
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

export default AssignRoles;
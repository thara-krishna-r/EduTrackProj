import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import ApiService from "../services/ApiService";
import "../styles/Dashboard.css";

const ManagePermissions = () => {
const [permissions, setPermissions] = useState([]);
const [roles, setRoles] = useState([]);

const [formData, setFormData] = useState({
  permissionName: "",
  permissionDescription: "",
  roleId: ""
});

useEffect(() => {
  loadPermissions();
  loadRoles();
}, []);

const loadRoles = async () => {
  const res =
    await ApiService.getAllRoles();

  setRoles(res.data);
};

const loadPermissions = async () => {
try {
const res = await ApiService.getAllPermissions();
setPermissions(res.data);
} catch (error) {
console.error(error);
}
};

const handleChange = (e) => {
setFormData({
...formData,
[e.target.name]: e.target.value,
});
};

const handleAddPermission = async (e) => {
  e.preventDefault();

  try {

    // Step 1: Create permission
    const permissionResponse =
      await ApiService.addPermission({
        permissionName: formData.permissionName,
        permissionDescription:
          formData.permissionDescription
      });

    const permissionId =
      permissionResponse.data.permissionId;

    // Step 2: Assign to selected role
    if (formData.roleId) {

      await ApiService.assignPermissionToRole(
        formData.roleId,
        permissionId
      );

    }

    alert(
      "Permission added and assigned successfully"
    );

    setFormData({
      permissionName: "",
      permissionDescription: "",
      roleId: ""
    });

    loadPermissions();

  } catch (error) {

    console.error(error);

    alert(
      "Failed to add permission"
    );

  }
};

const handleDelete = async (id) => {
const confirmDelete = window.confirm(
"Delete this permission?"
);


if (!confirmDelete) return;

try {
  await ApiService.deletePermission(id);

  alert("Permission deleted");

  loadPermissions();
} catch (error) {
  console.error(error);
  alert("Delete failed");
}


};

return ( <div className="admin-dashboard"> <Sidebar />


  <div className="admin-dashboard-content">
    <Header title="Manage Permissions" />

    <div className="dashboard-body">

      <h2 className="dashboard-title">
        Create New Permission
      </h2>

      <form
        className="edit-user-form"
        onSubmit={handleAddPermission}
      >
        <label>Permission Name</label>

        <input
          type="text"
          name="permissionName"
          value={formData.permissionName}
          onChange={handleChange}
          placeholder="ASSIGN_GUIDE"
          required
        />

        <label>Permission Description</label>

        <textarea
          rows="4"
          name="permissionDescription"
          value={formData.permissionDescription}
          onChange={handleChange}
          placeholder="Assign guide to project"
          required
        />

       

        <button
          type="submit"
          className="save-btn"
        >
          Add Permission
        </button>
      </form>

      <br />

      <div className="table-container">
        <table className="users-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Permission Name</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {permissions.length > 0 ? (
              permissions.map((permission) => (
                <tr
                  key={permission.permissionId}
                >
                  <td>
                    {permission.permissionId}
                  </td>

                  <td>
                    {permission.permissionName}
                  </td>

                  <td>
                    {permission.permissionDescription}
                  </td>

                  <td>
                    <button
                      className="delete-btn"
                      onClick={() =>
                        handleDelete(
                          permission.permissionId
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
                  colSpan="4"
                  style={{
                    textAlign: "center",
                  }}
                >
                  No permissions found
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

export default ManagePermissions;

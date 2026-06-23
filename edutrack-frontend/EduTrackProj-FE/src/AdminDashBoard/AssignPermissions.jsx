import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import ApiService from "../services/ApiService";
import "../styles/Dashboard.css";

const AssignPermissions = () => {

  const [roles, setRoles] = useState([]);
  const [permissions, setPermissions] = useState([]);

  const [selectedRole, setSelectedRole] =
    useState("");

  const [selectedPermission,
    setSelectedPermission] =
    useState("");

  useEffect(() => {
    loadRoles();
    loadPermissions();
  }, []);

  const loadRoles = async () => {
    try {

      const res =
        await ApiService.getAllRoles();

      setRoles(res.data);

    } catch (error) {

      console.error(error);

    }
  };

  const loadPermissions = async () => {
    try {

      const res =
        await ApiService.getAllPermissions();

      setPermissions(res.data);

    } catch (error) {

      console.error(error);

    }
  };

  const handleAssign =
    async () => {

      if (
        !selectedRole ||
        !selectedPermission
      ) {

        alert(
          "Please select role and permission"
        );

        return;
      }

      try {

        await ApiService
          .assignPermissionToRole(
            selectedRole,
            selectedPermission
          );

        alert(
          "Permission assigned successfully"
        );

        setSelectedRole("");
        setSelectedPermission("");

      } catch (error) {

        console.error(error);

        alert(
          "Failed to assign permission"
        );

      }
    };

  return (

    <div className="admin-dashboard">

      <Sidebar />

      <div className="admin-dashboard-content">

        <Header
          title="Assign Permissions"
        />

        <div className="dashboard-body">

          <div className="user-details-card">

            <h2>
              Assign Permission to Role
            </h2>

            <br />

            <label>
              Select Role
            </label>

            <select
              value={selectedRole}
              onChange={(e) =>
                setSelectedRole(
                  e.target.value
                )
              }
            >
              <option value="">
                Select Role
              </option>

              {roles.map(role => (
                <option
                  key={role.roleId}
                  value={role.roleId}
                >
                  {role.roleName}
                </option>
              ))}
            </select>

            <br />
            <br />

            <label>
              Select Permission
            </label>

            <select
              value={
                selectedPermission
              }
              onChange={(e) =>
                setSelectedPermission(
                  e.target.value
                )
              }
            >
              <option value="">
                Select Permission
              </option>

              {permissions.map(
                permission => (
                  <option
                    key={
                      permission.permissionId
                    }
                    value={
                      permission.permissionId
                    }
                  >
                    {
                      permission.permissionName
                    }
                  </option>
                )
              )}
            </select>

            <br />
            <br />

            <button
              className="save-btn"
              onClick={handleAssign}
            >
              Assign Permission
            </button>

          </div>

        </div>

      </div>

    </div>

  );
};

export default AssignPermissions;
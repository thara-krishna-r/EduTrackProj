import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import ProjectInChargeService from "../services/ProjectInChargeService";
import NotificationService from "../services/NotificationService";
import "../styles/Dashboard.css";

const HODDashboard = () => {
  const [projects, setProjects] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const navigate = useNavigate();

 const hodId =
localStorage.getItem("facultyId");

const userId =
localStorage.getItem("userId");

  useEffect(() => {
    loadProjects();
    loadUnreadNotifications();
  }, []);

  const loadProjects = async () => {
    try {
      const response =
        await ProjectInChargeService.getProjectsByHod(
          hodId
        );

      setProjects(response.data);
    } catch (error) {
      console.error(
        "Error loading projects:",
        error
      );
    }
  };

  const loadUnreadNotifications = async () => {
    try {
      const response =
        await NotificationService.getUnreadCount(
          hodId
        );

      setUnreadCount(response.data);
    } catch (error) {
      console.error(
        "Error loading notifications:",
        error
      );
    }
  };

  return (
    <div className="hod-dashboard">
      <Sidebar />

      <div className="hod-dashboard-content">
        <Header title="HOD Dashboard" />

        <div className="dashboard-body">

          <div className="dashboard-header-row">

            <h2 className="dashboard-title">
              Welcome, HOD
            </h2>

            <button
              className="notification-btn"
              onClick={() =>
                navigate("/notifications")
              }
            >
              🔔 Notifications ({unreadCount})
            </button>

          </div>

          {projects.length === 0 ? (
            <p>No projects assigned yet.</p>
          ) : (
            <table className="users-table">
              <thead>
                <tr>
                  <th>Project Title</th>
                  <th>Student</th>
                  <th>Status</th>
                  <th>Guide</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {projects.map((proj) => (
                  <tr key={proj.projectId}>
                    <td>{proj.projectTitle}</td>

                    <td>
                      {proj.student?.firstname}{" "}
                      {proj.student?.lastname}
                    </td>

                    <td>{proj.status}</td>

                    <td>
                      {proj.guide
                        ? `${proj.guide.firstname} ${proj.guide.lastname}`
                        : "Not Assigned"}
                    </td>

                    <td>
                      <button
                        className="assign-btn"
                        onClick={() =>
                          navigate(
                            `/hod/projects/${proj.projectId}`
                          )
                        }
                      >
                        View Details
                      </button>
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

export default HODDashboard;
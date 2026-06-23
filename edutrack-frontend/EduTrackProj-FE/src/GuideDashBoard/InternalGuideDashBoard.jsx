import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import ProjectInChargeService from "../services/ProjectInChargeService";
import "../styles/Dashboard.css";
import NotificationService from "../services/NotificationService";
import InternalGuideService from "../services/InternalGuideService";

const InternalGuideDashboard = () => {
  const [projects, setProjects] = useState([]);
  const [unreadCount,setUnreadCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const guideId =
  localStorage.getItem("facultyId");
  loadUnreadNotifications();

InternalGuideService
  .getProjectsAssigned(guideId)
  .then((res) => setProjects(res.data))
  .catch((err) =>
    console.error(err)
  );
  }, []);

  const loadUnreadNotifications =
  async () => {

    try {

      const response =
        await NotificationService
          .getUnreadCount(
            localStorage.getItem(
              "facultyId"
            )
          );

      setUnreadCount(
        response.data
      );

    } catch (error) {

      console.error(error);

    }
};

  return (
    <div className="guide-dashboard">
      <Sidebar />
      <div className="guide-dashboard-content">
        <Header title="Internal Guide Dashboard" />
        <div className="dashboard-body">
          <h2 className="dashboard-title">Welcome, Internal Guide</h2>

          <button
  className="notification-btn"
  onClick={() =>
    navigate("/notifications")
  }
>
  🔔 Notifications ({unreadCount})
</button>

          {projects.length === 0 ? (
            <p>No projects assigned yet.</p>
          ) : (
            <table className="users-table">
              <thead>
                <tr>
                  <th>Project Title</th>
                  <th>Student</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((proj) => (
                  <tr key={proj.projectId}>
                    <td>{proj.projectTitle}</td>
                    <td>
                      {proj.studentFirstName} {proj.studentLastName}
                    </td>
                    <td>{proj.status}</td>
                    <td>
                      <button
                        className="assign-btn"
                        onClick={() => navigate(`/guide/projects/${proj.projectId}`)}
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

export default InternalGuideDashboard;

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import "../styles/Dashboard.css";
import UserCard from "../components/UserCard";
import StudentService from "../services/StudentService";

const StudentDashboard = () => {
  const [projects, setProjects] = useState([]);
  const [feedbacks, setFeedbacks] = useState({});
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const navigate = useNavigate();
  const studentId = localStorage.getItem("studentId");

  useEffect(() => {
    if (!studentId) {
      alert("Student not logged in!");
      navigate("/login");
      return;
    }

    StudentService.getProjects(studentId)
      .then((res) => setProjects(res.data))
      .catch((err) => console.error("❌ Error fetching projects:", err));

    loadNotifications();
  }, [navigate, studentId]);

  const loadNotifications = () => {
    StudentService.getNotifications(studentId)
      .then((res) => {
        console.log("✅ Notifications:", res.data);
        setNotifications(res.data || []);
      })
      .catch((err) => console.error("❌ Error fetching notifications:", err));
  };

  const handleNotificationClick = (notificationId) => {
    if (!notificationId) return;
    StudentService.markNotificationAsRead(studentId, notificationId)
      .then(() => loadNotifications())
      .catch((err) => console.error("❌ Error marking as read:", err));
  };

  const handleOpenNotifications = () => {
    setShowNotifications((prev) => !prev);
  };

  const handleUpdateClick = (projectId) => {
    navigate(`/update-project/${studentId}/${projectId}`);
  };

  const handleViewFeedback = (projectId) => {
    StudentService.getFeedback(studentId, projectId)
      .then((res) =>
        setFeedbacks((prev) => ({
          ...prev,
          [projectId]: res.data,
        }))
      )
      .catch((err) => console.error("❌ Error fetching feedback:", err));
  };

  return (
    <div className="student-dashboard">
      <Sidebar />
      <div className="student-dashboard-content">
        <Header title="Student Dashboard" />
        <div className="dashboard-body">
          <div className="dashboard-header">
            <h2 className="dashboard-title">Welcome, Student</h2>

            {/* 🔔 Notifications */}
            <div className="notification-section">
              <button className="notification-btn" onClick={handleOpenNotifications}>
                Notifications ({notifications.filter((n) => !n.read).length})
              </button>

              {showNotifications && (
                <div className="notification-dropdown">
                  {notifications.length === 0 ? (
                    <p>No notifications</p>
                  ) : (
                    <ul>
                      {notifications.map((n) => (
                        <li
                          key={n.notificationId}
                          onClick={() => handleNotificationClick(n.notificationId)}
                          style={{
                            backgroundColor: n.read ? "#f5f5f5" : "#e0f7fa",
                            padding: "5px",
                            marginBottom: "3px",
                            cursor: "pointer",
                          }}
                        >
                          <strong>{n.type}</strong>: {n.message}
                          <br />
                          <small>{new Date(n.createdAt).toLocaleString()}</small>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          </div>

          <UserCard />

          {/* 🧩 PROJECTS TABLE */}
          <h3>Your Projects</h3>
          {projects.length === 0 ? (
            <p>No projects submitted yet.</p>
          ) : (
            <table className="users-table">
              <thead>
                <tr>
                  <th>Project Title</th>
                  <th>Description</th>
                  <th>Status</th>
                  <th>Action</th>
                  <th>Feedback</th>
                  <th>Approvals</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((proj) => (
                  <tr key={proj.projectId}>
                    <td>{proj.projectTitle}</td>
                    <td>{proj.description}</td>
                    <td>{proj.status}</td>
                    <td>
                      <button
                        className="edit-btn"
                        onClick={() => handleUpdateClick(proj.projectId)}
                      >
                        Update
                      </button>
                    </td>
                    <td>
                      <button
                        className="assign-btn"
                        onClick={() => handleViewFeedback(proj.projectId)}
                      >
                        View Feedback
                      </button>
                      {feedbacks[proj.projectId] && (
                        <ul className="feedback-list">
                          {feedbacks[proj.projectId].length > 0 ? (
                            feedbacks[proj.projectId].map((f) => (
                              <li key={f.feedbackId}>
                                {f.feedbackText} (
                                {new Date(f.createdAt).toLocaleDateString()})
                              </li>
                            ))
                          ) : (
                            <li>No feedback yet</li>
                          )}
                        </ul>
                      )}
                    </td>
                    <td>
                      <button
                        className="assign-btn"
                        onClick={() => navigate(`/student/projects/${proj.projectId}`)}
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

export default StudentDashboard;

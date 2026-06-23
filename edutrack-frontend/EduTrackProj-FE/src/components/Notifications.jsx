import React, {
  useEffect,
  useState,
} from "react";

import Sidebar from "./Sidebar";
import Header from "./Header";

import NotificationService
  from "../services/NotificationService";

import "../styles/Dashboard.css";

const Notifications = () => {

  const [notifications, setNotifications] =
    useState([]);

  const userId =
    localStorage.getItem("userId");

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {

      const response =
        await NotificationService.getNotifications(
          userId
        );

      setNotifications(response.data);

    } catch (error) {
      console.error(
        "Failed to load notifications",
        error
      );
    }
  };

  const markAsRead = async (
    notificationId
  ) => {

    try {

      await NotificationService.markAsRead(
        userId,
        notificationId
      );

      loadNotifications();

    } catch (error) {

      console.error(
        "Failed to mark notification",
        error
      );

    }

  };

  return (
    <div className="admin-dashboard">

      <Sidebar />

      <div className="admin-dashboard-content">

        <Header title="Notifications" />

        <div className="dashboard-body">

          <h2 className="dashboard-title">
            My Notifications
          </h2>

          <div className="table-container">

            <table className="users-table">

              <thead>
                <tr>
                  <th>Type</th>
                  <th>Message</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>

                {notifications.length > 0 ? (

                  notifications.map(
                    (notification) => (

                      <tr
                        key={
                          notification.notificationId
                        }
                      >

                        <td>
                          {notification.type}
                        </td>

                        <td>
                          {notification.message}
                        </td>

                        <td>
                          {notification.createdAt}
                        </td>

                        <td>
                          {notification.read
                            ? "Read"
                            : "Unread"}
                        </td>

                        <td>
  {!notification.read ? (
    <button
      className="edit-btn"
      onClick={() =>
        markAsRead(notification.notificationId)
      }
    >
      Mark Read
    </button>
  ) : (
    <span style={{ color: "green", fontWeight: "bold" }}>
      ✓ Completed
    </span>
  )}
</td>

                      </tr>

                    )
                  )

                ) : (

                  <tr>

                    <td
                      colSpan="5"
                      style={{
                        textAlign: "center",
                      }}
                    >
                      No notifications found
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

export default Notifications;
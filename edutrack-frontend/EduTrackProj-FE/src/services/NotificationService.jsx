import axios from "axios";

const NOTIFICATION_API =
  "http://localhost:8094/studentDashboard";

const NotificationService = {

  getNotifications: (studentId) =>
    axios.get(
      `${NOTIFICATION_API}/notifications/${studentId}`
    ),

  markAsRead: (
    studentId,
    notificationId
  ) =>
    axios.post(
      `${NOTIFICATION_API}/notifications/mark-read/${studentId}/${notificationId}`
    ),
    getUnreadCount: (userId) =>
  axios.get(
    `${NOTIFICATION_API}/notifications/unread-count/${userId}`
  ),

};

export default NotificationService;
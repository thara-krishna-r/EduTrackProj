import axios from "axios";

const API_URL = "http://localhost:8094/studentDashboard";
const CATEGORY_API = "http://localhost:8094/categories";

const StudentService = {
  submitProject: (studentId, formData) =>
    axios.post(`${API_URL}/submit-project/${studentId}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),

  getProjects: (studentId) =>
    axios.get(`${API_URL}/projects/${studentId}`),

  getProjectById: (studentId, projectId) =>
    axios.get(`${API_URL}/projects/${studentId}/${projectId}`),

  updateProject: (studentId, projectId, formData) =>
    axios.put(
      `${API_URL}/update-project/${studentId}/${projectId}`,
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    ),

  // IMPORTANT
  getAllCategories: () =>
    axios.get(`${CATEGORY_API}/all`),

  getGuidelines: () =>
    axios.get("http://localhost:8094/documents/guidelines"),

  getFeedback: (studentId, projectId) =>
    axios.get(`${API_URL}/projects/${studentId}/${projectId}/feedback`),

  getNotifications: (studentId) =>
    axios.get(`${API_URL}/notifications/${studentId}`),

  markNotificationAsRead: (studentId, notificationId) =>
    axios.put(
      `${API_URL}/notifications/${studentId}/read/${notificationId}`
    ),

  getQueries: (projectId) =>
    axios.get(`${API_URL}/queries/${projectId}`),

  raiseQuery: (queryData) =>
    axios.post(`${API_URL}/raise-query`, queryData),

  // ======================
  // MY TASKS
  // ======================

  getMyTasks: (studentId) =>
    axios.get(
      `${API_URL}/tasks/${studentId}`
    ),

  updateTaskStatus: (
    taskId,
    status
  ) =>
    axios.put(
      `${API_URL}/tasks/${taskId}/status?status=${status}`
    ),
};

export default StudentService;
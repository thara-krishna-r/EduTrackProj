import axios from "axios";

const API_URL = "http://localhost:8094/api/internal-guide";

const InternalGuideService = {
  getProjectsAssigned: (guideId) =>
    axios.get(`${API_URL}/projects/${guideId}`),

  getTasks: (projectId) =>
    axios.get(`${API_URL}/projects/${projectId}/tasks`),

  assignTask: (projectId, task) =>
    axios.post(`${API_URL}/projects/${projectId}/tasks`, task),

  updateTaskStatus: (taskId, status) =>
    axios.put(`${API_URL}/tasks/${taskId}/status?status=${status}`),

  getProjectProgress: (projectId) =>
    axios.get(`${API_URL}/projects/${projectId}/progress`),

  approveReport: (projectId) =>
    axios.put(`${API_URL}/projects/${projectId}/approve-report`),

  // ✅ Get collaboration messages
  getCollaboration: (projectId) =>
    axios.get(`${API_URL}/projects/${projectId}/collaboration`),

  // ✅ Add collaboration message
  addCollaboration: (projectId, feedbackText) =>
    axios.post(`${API_URL}/projects/${projectId}/collaboration`, {
      feedbackText,
      userId: localStorage.getItem("userId"),
      role: localStorage.getItem("role"), // "STUDENT" or "FACULTY"
    }),
    getProjectById: (projectId) =>
  axios.get(`${API_URL}/projects/details/${projectId}`),
    addFeedback: (projectId, comments) =>
    axios.post(`${API_URL}/projects/${projectId}/feedback`, {
      comments: comments,
    }),


};


export default InternalGuideService;

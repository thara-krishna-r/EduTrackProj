import axios from "axios";

const API_URL = "http://localhost:8094/api/approvals";

const ProjectApprovalService = {
  // 🔹 Get all approvals for a project
  getApprovalsByProject: (projectId) => {
    return axios.get(`${API_URL}/project/${projectId}`);
  },

  // 🔹 Get all approvals by a specific user (HOD, Guide, In-charge)
  getApprovalsByUser: (userId) => {
    return axios.get(`${API_URL}/user/${userId}`);
  },

  // 🔹 Create a new approval record
  createApproval: (approvalData) => {
  return axios.post(API_URL, approvalData);
},

  // 🔹 Delete approval (if needed by Admin)
  deleteApproval: (id) => {
    return axios.delete(`${API_URL}/${id}`);
  },
};

export default ProjectApprovalService;

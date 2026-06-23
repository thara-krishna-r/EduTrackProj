import axios from "axios";

const API_URL = "http://localhost:8094/project-in-chargeDashboard";

const ProjectInChargeService = {
  // Get all projects (to list in dashboard)
  getAllProjects: () => {
    return axios.get(`${API_URL}`);
  },
  // Get all internal guides
getAllGuides: () => {
  return axios.get(`${API_URL}/guides`);
},
  // Assign guide to a project
  assignGuide: (projectId, guideId) => {
    return axios.put(`${API_URL}/${projectId}/assign-guide/${guideId}`);
  },

  // Auto-assign guide with minimum load
  autoAssignGuide: (projectId) => {
    return axios.put(`${API_URL}/${projectId}/assign-guide/auto`);
  },

  // Monitor projects (same as getAllProjects but you can filter by status if needed)
  getProjectsByStatus: (status) => {
    return axios.get(`${API_URL}?status=${status}`);
  },

  // Handle student queries (could be Feedback table or custom endpoint)
  getStudentQueries: () => {
    return axios.get(`${API_URL}/student-queries`);
  },

  // Report progress to HOD (you might link this with feedback/notifications)
  reportProgress: (projectId, reportData) => {
    return axios.post(`${API_URL}/${projectId}/report-progress`, reportData);
  },
  // Reply to a student query
// replyToQuery: (feedbackId, replyData) => {
//   return axios.post(`${API_URL}/student-queries/${feedbackId}/reply`, replyData);
// },
// Get all HODs
getAllHODs: () => {
  return axios.get(`${API_URL}/hods`);
},

// Assign HOD to project
assignHOD: (projectId, hodId) => {
  return axios.put(`${API_URL}/${projectId}/assign-hod/${hodId}`);
},
getAllQueries: () => {
  return axios.get(`${API_URL}/queries`);
},

getProjectsByHod: (hodId) =>
  axios.get(
    `http://localhost:8094/project-in-chargeDashboard/hod/${hodId}`
  ),


  // Reply to a query
   replyToQuery: (queryId, facultyId, replyText) => {
    return axios.post(
      `${API_URL}/queries/${queryId}/reply`,
      null, // no body, we’re sending params
      {
        params: {
          facultyId: facultyId,
          replyText: replyText,
        },
      }
    );
  }
};

export default ProjectInChargeService;

// src/services/HODService.jsx
import axios from "axios";

const API_BASE_URL = "http://localhost:8094/api/hod"; // adjust base path to your backend controller

class HODService {
  // Get all pending projects
 getPendingProjects(hodId) {
  return axios.get(
    `${API_BASE_URL}/projects/pending/${hodId}`
  );
}

approveProject(projectId) {
  return axios.put(
    `${API_BASE_URL}/projects/${projectId}/approve`
  );
}

rejectProject(projectId, comments) {
  return axios.put(
    `${API_BASE_URL}/projects/${projectId}/reject`,
    null,
    {
      params: { comments },
    }
  );
}

getProjectById(projectId) {
  return axios.get(
    `${API_BASE_URL}/projects/${projectId}`
  );
}
requestModification(
  projectId,
  comments
) {
  return axios.put(
    `${API_BASE_URL}/projects/${projectId}/request-modification`,
    null,
    {
      params: { comments },
    }
  );
}

getReviewedProjects() {
  return axios.get(
    `${API_BASE_URL}/projects/reviewed`
  );
}
 
  getPendingCount() {
    return axios.get(`${API_BASE_URL}/projects/count/pending`);
  }

  getActiveCount() {
    return axios.get(`${API_BASE_URL}/projects/count/active`);
  }

  getActiveProjects() {
  return axios.get(`${API_BASE_URL}/projects/active`);
}

getRejectedCount() {
  return axios.get(`${API_BASE_URL}/projects/count/rejected`);
}

getRejectedProjects() {
  return axios.get(`${API_BASE_URL}/projects/rejected`);
}

}

export default new HODService();

import axios from "axios";

const USER_API = "http://localhost:8094/users";
const ROLE_API = "http://localhost:8094/roles"; 
const PROJECT_API = "http://localhost:8094/projects";
const TAG_API = "http://localhost:8094/tags";
const ADMIN_API = "http://localhost:8094/admin"; 
const TEMPLATE_API = "http://localhost:8094/templates";
const DOC_API = "http://localhost:8094/documents";
const AUDIT_API = "http://localhost:8094/audit";
const ACTIVITY_API = "http://localhost:8094/activity";
const REPORT_API = "http://localhost:8094/reports";
const COLLAB_API = "http://localhost:8094/api/collaborators";
const SETTINGS_API = "http://localhost:8094/settings";
const CATEGORY_API = "http://localhost:8094/categories";
const PERMISSION_API = "http://localhost:8094/permissions";

const ApiService = {
  // ================= USERS =================
  registerUser: (data) => axios.post(`${USER_API}/register`, data),
  login: (data) => axios.post(`${USER_API}/login`, data),
  profileComplete: (data) =>
    axios.post(`${USER_API}/profile-complete`, data, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
    forgotPassword: (email) =>
  axios.post(
    `${USER_API}/forgot-password`,
    null,
    {
      params: { email }
    }
  ),

resetPassword: (
  email,
  token,
  newPassword
) =>
  axios.post(
    `${USER_API}/reset-password`,
    null,
    {
      params: {
        email,
        token,
        newPassword
      }
    }
  ),
    
  getAllUsers: () => axios.get(USER_API),
  getUserById: (id) => axios.get(`${USER_API}/${id}`),
  addUser: (data) => axios.post(USER_API, data),
  updateUser: (id, data) => axios.put(`${USER_API}/${id}`, data),
  deleteUser: (id) => axios.delete(`${USER_API}/${id}`),

  // ================= ROLES =================
  addRole: (data) => axios.post(ROLE_API, data),
  assignRoleToUser: (userId, roleId) =>
    axios.post(`${USER_API}/assign-roles`, null, {
      params: { userId, roleId },
    }),
getAllRoles: () => axios.get(`${ROLE_API}/all`),

updateRole: (id, role) =>
  axios.put(`${ROLE_API}/${id}`, role),

deleteRole: (id) =>
  axios.delete(`${ROLE_API}/${id}`),

    // Permissions

getAllPermissions: () =>
  axios.get(`${PERMISSION_API}/all`),

addPermission: (data) =>
  axios.post(`${PERMISSION_API}/create`, data),

deletePermission: (id) =>
  axios.delete(`${PERMISSION_API}/${id}`),

assignPermissionToRole: (roleId, permissionId) =>
  axios.post(
    "http://localhost:8094/role-permission/assign-role",
    null,
    {
      params: {
        roleId,
        permissionId
      }
    }
  ),

  // ================= GUIDELINES =================
uploadGuidelines: (adminId, formData) => {
  return axios.post(`http://localhost:8094/users/upload-guidelines`, formData, {
    params: { adminId }, // backend expects adminId as request param
    headers: { "Content-Type": "multipart/form-data" },
  });
},

getGuidelines: () => axios.get("http://localhost:8094/users/guidelines"),

// ---------- Categories ----------
getAllCategories: () => axios.get(`${CATEGORY_API}/all`),


addCategory: (category) =>
  axios.post(`${CATEGORY_API}/create`, category),

updateCategory: (id, category) =>
  axios.put(`${CATEGORY_API}/${id}`, category),

deleteCategory: (id) =>
  axios.delete(`${CATEGORY_API}/${id}`),

// ================= PROJECTS =================
getPendingProjects: () => axios.get(`${PROJECT_API}/pending`),


// Get all internal guides (faculty with role = GUIDE/INTERNAL_GUIDE)
getAllGuides: () => axios.get(`${USER_API}/guides`),

// Assign guide to project
assignGuide: (projectId, guideId) =>
  axios.post(`${PROJECT_API}/assign-guide`, null, {
    params: { projectId, guideId },
  }),
   getAllTags: () => axios.get(TAG_API),
  addTag: (data) => axios.post(TAG_API, data),
  deleteTag: (id) => axios.delete(`${TAG_API}/${id}`),
   // ---------- Activity & Audit ----------
  getActivityLogs: () => axios.get(`${ACTIVITY_API}/all`),
  getAuditLogs: () => axios.get(`${AUDIT_API}/all`),

  // ---------- Document Versions ----------
  getAllDocumentVersions: () =>axios.get(`${DOC_API}/all`),
  getProjectDocumentVersions: (projectId) => axios.get(`${DOC_API}/project/${projectId}`),

  // ---------- Templates (controller already present) ----------
  uploadTemplate: (userId, formData) =>
  axios.post(`${TEMPLATE_API}/upload`, formData, {
    params: { userId },
    headers: { "Content-Type": "multipart/form-data" },
  }),

getAllTemplates: () =>
  axios.get(`${TEMPLATE_API}/all`),

updateTemplate: (userId, id, formData) =>
  axios.put(`${TEMPLATE_API}/update/${id}`, formData, {
    params: { userId },
    headers: { "Content-Type": "multipart/form-data" },
  }),

deleteTemplate: (userId, id) =>
  axios.delete(`${TEMPLATE_API}/delete/${id}`, {
    params: { userId },
  }),
  

  // ---------- Settings ----------
  getAllSettings: () => axios.get(`${SETTINGS_API}/all`),
  saveOrUpdateSetting: (userId, key, value, description) =>
    axios.post(`${SETTINGS_API}/save`, null, { params: { userId, key, value, description } }),
  deleteSetting: (userId, id) => axios.delete(`${SETTINGS_API}/delete/${id}`, { params: { userId } }),

  // ---------- Reports ----------
  getAllReports: () => axios.get(`${REPORT_API}/all`), // optionally implement /all in backend
  getReportsByProject: (projectId) => axios.get(`${REPORT_API}/project/${projectId}`),
  getReportsByUser: (userId) => axios.get(`${REPORT_API}/user/${userId}`),
  createReport: (report) => axios.post(`${REPORT_API}/create`, report),
  deleteReport: (reportId) => axios.delete(`${REPORT_API}/${reportId}`),

  // ---------- External Collaborators ----------
  addCollaborator: (projectId, collaborator) => axios.post(`${COLLAB_API}/add/${projectId}`, collaborator),
  getCollaboratorsByProject: (projectId) => axios.get(`${COLLAB_API}/project/${projectId}`),
  updateCollaborator: (id, collaborator) => axios.put(`${COLLAB_API}/update/${id}`, collaborator),
  deleteCollaborator: (id) => axios.delete(`${COLLAB_API}/delete/${id}`),
};

export default ApiService;

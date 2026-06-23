import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

import Login from './pages/Login';
import Register from './pages/Register';
import ProfileComplete from './pages/ProfileComplete';
import AdminDashboard from './AdminDashBoard/AdminDashBoard';
import { UserProvider } from './contexts/UserContext';
import ManageUsers from './AdminDashBoard/ManageUsers';
import EditUser from './AdminDashBoard/EditUser';
import AssignRoles from './AdminDashBoard/AssignRoles';
import UploadGuidelines from './AdminDashBoard/UploadGuidelines';
import StudentDashboard from './StudentDashBoard/StudentDashBoard';
import SubmitProject from './StudentDashBoard/SubmitProject';
import UpdateProject from './StudentDashBoard/UpdateProject';
import MonitorProjects from './ProjectInChargeDashBoard/MonitorProjects';
import RaiseQuery from './StudentDashBoard/RaiseQuery';
import HODDashboard from './HODDashBoard/HODDashBoard';
import InternalGuideDashboard from './GuideDashBoard/InternalGuideDashboard';
import ApproveProjects from './HODDashBoard/ApproveProjects';
import ViewProjects from './HODDashBoard/ViewProjects';
import RejectedProjects from './HODDashBoard/RejectedProjects';
import ReviewProjects from './GuideDashBoard/ReviewProjects';
import GuideStudents from './GuideDashBoard/GuideStudents';
import MonitorProgress from './GuideDashBoard/MonitorProgress';
import ApproveReports from './GuideDashBoard/ApproveReports';
import Collaborate from './GuideDashBoard/Collaborate';
import UserDetails from './AdminDashBoard/UserDetails';
import ViewGuidelines from './StudentDashBoard/ViewGuidelines';
import Logout from './components/Logout';
import PendingProjects from './AdminDashBoard/PendingProjects';
import QueriesDashboard from './ProjectInChargeDashBoard/QueriesDashboard';
import ManageTags from './AdminDashBoard/ManageTags';
import ProjectInChargeDashboard from './ProjectInChargeDashBoard/ProjectInChargeDashboard';
import StudentProjectDetails from './StudentDashBoard/StudentProjectDetails';
import HodProjectDetails from './HODDashBoard/HodProjectDetails';
import GuideProjectDetails from './GuideDashBoard/GuideProjectDetails';
import InchargeProjectDetails from './ProjectInChargeDashBoard/InchargeProjectDetails'; 
import ActivityLog from './AdminDashBoard/ActivityLog';
import AuditLog from './AdminDashBoard/AuditLog';
import DocumentVersions from './AdminDashBoard/DocumentVersions';
import DocumentVersion from './AdminDashBoard/DocumentVersions';
import Template from './AdminDashBoard/Template';
import Settings from './AdminDashBoard/Setting';
import Reports from './AdminDashBoard/Reports';
import ExternalCollaborator from './AdminDashBoard/ExternalCollaborator';
import ManagePermissions from './AdminDashBoard/ManagePermissions';
import Notifications from './components/Notifications'
import MyTasks from './StudentDashBoard/MyTasks';
import ManageCategories from './AdminDashBoard/ManageCategories';
import AssignPermissions from './AdminDashBoard/AssignPermissions';
import ResetPassword from './pages/ResetPassword';


function App() {
  return (
    <UserProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Register />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/completeProfile" element={<ProfileComplete />} />
          <Route path="/logout" element={<Logout />} />
          <Route path="/reset-password" element={<ResetPassword />}/>

          {/* Admin */}
          <Route path="/adminDashboard" element={<AdminDashboard />} />
          <Route path="/manage-users" element={<ManageUsers />} />
          <Route path="/edit-user/:id" element={<EditUser />} />
          <Route path="/assign-roles" element={<AssignRoles />} />
          <Route path="/manage-permissions" element={<ManagePermissions />}/>
          <Route path="/upload-guidelines" element={<UploadGuidelines />} />
          <Route path="/pending-projects" element={<PendingProjects />} />
          <Route path="/user-details/:id" element={<UserDetails />} />
          <Route path="/manage-tags" element={<ManageTags />} />
          <Route path="/admin/activity-log" element={<ActivityLog />} />
          <Route path="/admin/audit-log" element={<AuditLog />} />
          <Route path="/admin/document-versions" element={<DocumentVersion />}/>
          <Route path="/admin/templates" element={<Template />} />
          <Route path="/admin/settings"element={<Settings />} />
          <Route path="/admin/reports"element={<Reports />} />
          <Route path="/admin/collaborators"element={<ExternalCollaborator />}/>
          <Route path="/admin/categories" element={<ManageCategories />} />
          <Route path="/assign-permissions" element={<AssignPermissions />}/>


          {/* Student */}
          <Route path="/studentDashboard" element={<StudentDashboard />} />
          <Route path="/submit-project" element={<SubmitProject />} />
          <Route path="/update-project/:studentId/:projectId" element={<UpdateProject />} />
          <Route path="/student-queries" element={<RaiseQuery />} />
          <Route path="/view-guidelines" element={<ViewGuidelines />} />
          <Route path="/student/projects/:id" element={<StudentProjectDetails />} />
          <Route path="/mytasks" element={<MyTasks />} />

          {/* Project In-Charge */}
          <Route path="/project-in-chargeDashboard" element={<ProjectInChargeDashboard />} />
          <Route path="/monitor-projects" element={<MonitorProjects />} />
          <Route path="/queries-dashboard" element={<QueriesDashboard />} />
          <Route path="/incharge/projects/:id" element={<InchargeProjectDetails />} />

          {/* HOD */}
          <Route path="/hodDashboard" element={<HODDashboard />} />
          <Route path="/approve-projects" element={<ApproveProjects />} />
          <Route path="/view-projects" element={<ViewProjects />} />
          <Route path="/rejected-projects" element={<RejectedProjects />} />
          <Route path="/hod/projects/:id" element={<HodProjectDetails />} />
          <Route path="/notifications" element={<Notifications />}/>

          {/* Internal Guide */}
          <Route path="/internalGuideDashboard" element={<InternalGuideDashboard />} />
          <Route path="/guide-students/:projectId" element={<GuideStudents />} />
          <Route path="/review-projects" element={<ReviewProjects />} />
          <Route path="/monitor-progress" element={<MonitorProgress />} />
          <Route path="/monitor-progress/:projectId" element={<MonitorProgress />} />
          <Route path="/approve-reports" element={<ApproveReports />} />
          <Route path="/collaborate/:projectId" element={<Collaborate />} />
          <Route path="/guide/projects/:id" element={<GuideProjectDetails />} />
        </Routes>
      </Router>
    </UserProvider>
  );
}

export default App;

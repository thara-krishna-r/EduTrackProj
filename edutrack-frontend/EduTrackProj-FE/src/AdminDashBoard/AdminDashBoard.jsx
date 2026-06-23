import React from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import '../styles/Dashboard.css';
import { useNavigate } from 'react-router-dom';

/**
 * AdminDashboard Component
 * 
 * Displays the main dashboard for admin users with quick access cards
 * for managing users, roles, guidelines, projects, logs, reports, and settings.
 */
const AdminDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="admin-dashboard">
      {/* Sidebar navigation */}
      <Sidebar />

      <div className="admin-dashboard-content">
        {/* Page header */}
        <Header title="Admin Dashboard" />

        <div className="dashboard-body">
          {/* Welcome section */}
          <h2 className="dashboard-title">Welcome, Admin</h2>
          <p className="dashboard-subtitle">
            Manage users, assign roles, upload project guidelines, and oversee pending project approvals.
          </p>

          {/* Grid of dashboard cards */}
          <div className="card-grid">

            {/* Manage Users card */}
            <div className="dashboard-card">
              <h3>Manage Users</h3>
              <p>View, edit, and remove users in the system.</p>
              <button onClick={() => navigate('/manage-users')}>Go</button>
            </div>

            {/* Manage Permissions card */}
<div className="dashboard-card">
  <h3>Manage Permissions</h3>
  <p>Create and manage system permissions.</p>
  <button onClick={() => navigate('/manage-permissions')}>
    Go
  </button>
</div>

{/* Assign Permissions card */}
<div className="dashboard-card">
  <h3>Assign Permissions</h3>
  <p>Assign permissions to system roles.</p>
  <button
    onClick={() =>
      navigate("/assign-permissions")
    }
  >
    Go
  </button>
</div>

            {/* Assign Roles card */}
            <div className="dashboard-card">
              <h3>Assign Roles</h3>
              <p>Assign or modify user roles & permissions.</p>
              <button onClick={() => navigate('/assign-roles')}>Go</button>
            </div>

            {/* Upload Guidelines card */}
            <div className="dashboard-card">
              <h3>Upload Guidelines</h3>
              <p>Upload academic guidelines and project documents.</p>
              <button onClick={() => navigate('/upload-guidelines')}>Go</button>
            </div>

            {/* Pending Projects card */}
            <div className="dashboard-card">
              <h3>Pending Projects</h3>
              <p>Review and manage pending project proposals.</p>
              <button onClick={() => navigate('/pending-projects')}>Go</button>
            </div>

            {/* Manage Tags card */}
            <div className="dashboard-card">
              <h3>Manage Tags</h3>
              <p>Add or view tags for projects.</p>
              <button onClick={() => navigate('/manage-tags')}>Go</button>
            </div>

            {/* Manage Categories card */}
            <div className="dashboard-card">
  <h3>Manage Categories</h3>
  <p>Add, edit and delete project categories.</p>
  <button
    onClick={() =>
      navigate("/admin/categories")
    }
  >
    Go
  </button>
</div>

            {/* Activity Log card */}
            <div className="dashboard-card">
              <h3>Activity Log</h3>
              <p>View system activity logs.</p>
              <button onClick={() => navigate('/admin/activity-log')}>Go</button>
            </div>

            {/* Audit Log card */}
            <div className="dashboard-card">
              <h3>Audit Log</h3>
              <p>Audited changes across the system.</p>
              <button onClick={() => navigate('/admin/audit-log')}>Go</button>
            </div>

            {/* Document Versions card */}
            <div className="dashboard-card">
              <h3>Document Versions</h3>
              <p>Project documents, guidelines, and uploads history.</p>
              <button onClick={() => navigate('/admin/document-versions')}>Go</button>
            </div>

            {/* Templates card */}
            <div className="dashboard-card">
              <h3>Templates</h3>
              <p>Manage uploadable templates.</p>
              <button onClick={() => navigate('/admin/templates')}>Go</button>
            </div>

            {/* Settings card */}
            <div className="dashboard-card">
              <h3>Settings</h3>
              <p>Application-wide configuration.</p>
              <button onClick={() => navigate('/admin/settings')}>Go</button>
            </div>

            {/* Reports card */}
            <div className="dashboard-card">
              <h3>Reports</h3>
              <p>Generated reports (download/view).</p>
              <button onClick={() => navigate('/admin/reports')}>Go</button>
            </div>

            {/* External Collaborators card */}
            <div className="dashboard-card">
              <h3>External Collaborators</h3>
              <p>Manage external collaborators linked to projects.</p>
              <button onClick={() => navigate('/admin/collaborators')}>Go</button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

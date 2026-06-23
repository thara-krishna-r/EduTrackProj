import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import "../styles/ProjectInChargeDashboard.css";
import UserCard from "../components/UserCard";
import ProjectInChargeService from "../services/ProjectInChargeService";

const ProjectInChargeDashboard = () => {
  const [projects, setProjects] = useState([]);
  const [guides, setGuides] = useState([]);
  const [hods, setHods] = useState([]);
  const [selectedGuides, setSelectedGuides] = useState({});
  const [selectedHods, setSelectedHods] = useState({});
  const navigate = useNavigate();

  // Load all projects
  useEffect(() => {
    ProjectInChargeService.getAllProjects()
      .then((res) => setProjects(res.data))
      .catch((err) => console.error("Error loading projects:", err));
  }, []);

  // Load all guides
  useEffect(() => {
    ProjectInChargeService.getAllGuides()
      .then((res) => setGuides(res.data))
      .catch((err) => console.error("Error loading guides:", err));
  }, []);

  // Load all HODs
  useEffect(() => {
    ProjectInChargeService.getAllHODs()
      .then((res) => setHods(res.data))
      .catch((err) => console.error("Error loading HODs:", err));
  }, []);

  const handleGuideChange = (projectId, guideId) => {
    setSelectedGuides((prev) => ({
      ...prev,
      [projectId]: guideId,
    }));
  };

  const handleAssignGuide = (projectId) => {
    const guideId = selectedGuides[projectId];
    if (!guideId) {
      alert("Please select a guide before assigning!");
      return;
    }
    ProjectInChargeService.assignGuide(projectId, guideId)
      .then(() => {
        alert("Guide assigned successfully!");
        return ProjectInChargeService.getAllProjects();
      })
      .then((res) => setProjects(res.data))
      .catch((err) => console.error(err));
  };

  const handleHODChange = (projectId, hodId) => {
    setSelectedHods((prev) => ({
      ...prev,
      [projectId]: hodId,
    }));
  };

  const handleAssignHOD = (projectId) => {
    const hodId = selectedHods[projectId];
    if (!hodId) {
      alert("Please select an HOD before assigning!");
      return;
    }
    ProjectInChargeService.assignHOD(projectId, hodId)
      .then(() => {
        alert("HOD assigned successfully!");
        return ProjectInChargeService.getAllProjects();
      })
      .then((res) => setProjects(res.data))
      .catch((err) => console.error(err));
  };

  return (
    <div className="incharge-dashboard">
      <Sidebar />
      <div className="incharge-dashboard-content">
        <Header title="Project In-Charge Dashboard" />
        <div className="dashboard-body">
          <h2 className="dashboard-title">Welcome, Project In-Charge</h2>
          <UserCard />

          <h3>All Projects</h3>
          {projects.length === 0 ? (
            <p>No projects available.</p>
          ) : (
            <table className="users-table">
              <thead>
                <tr>
                  <th>Project Title</th>
                  <th>Student</th>
                  <th>Status</th>
                  <th>Guide</th>
                  <th>Action</th>
                  <th>HOD</th>
                  <th>Action</th>
                  <th>Approvals</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((proj) => (
                  <tr key={proj.projectId}>
                    <td>{proj.projectTitle}</td>
                    <td>
                      {proj.student?.firstname} {proj.student?.lastname}
                    </td>
                    <td>{proj.status}</td>

                    {/* Guide assignment */}
                    <td>
                      {proj.guide ? (
                        `${proj.guide.firstname} ${proj.guide.lastname}`
                      ) : (
                        <select
                          value={selectedGuides[proj.projectId] || ""}
                          onChange={(e) =>
                            handleGuideChange(proj.projectId, e.target.value)
                          }
                        >
                          <option value="">-- Select Guide --</option>
                          {guides.map((guide) => (
                            <option key={guide.id} value={guide.id}>
                              {guide.firstname} {guide.lastname}
                            </option>
                          ))}
                        </select>
                      )}
                    </td>
                    <td>
                      <button
                        className="assign-btn"
                        onClick={() => handleAssignGuide(proj.projectId)}
                      >
                        Assign Guide
                      </button>
                    </td>

                    {/* HOD assignment */}
                    <td>
                      {proj.hod ? (
                        `${proj.hod.firstname} ${proj.hod.lastname}`
                      ) : (
                        <select
                          value={selectedHods[proj.projectId] || ""}
                          onChange={(e) =>
                            handleHODChange(proj.projectId, e.target.value)
                          }
                        >
                          <option value="">-- Select HOD --</option>
                          {hods.map((hod) => (
                            <option key={hod.id} value={hod.id}>
                              {hod.firstname} {hod.lastname}
                            </option>
                          ))}
                        </select>
                      )}
                    </td>
                    <td>
                      <button
                        className="assign-btn"
                        onClick={() => handleAssignHOD(proj.projectId)}
                      >
                        Assign HOD
                      </button>
                    </td>

                    {/* Approvals column */}
                    <td>
                      <button
                        className="assign-btn"
                        onClick={() =>
                          navigate(`/incharge/projects/${proj.projectId}`)
                        }
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectInChargeDashboard;

import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useUser } from "../contexts/UserContext";
import InternalGuideService from "../services/InternalGuideService";
import "../styles/CommonComponents.css";

const Sidebar = () => {
  const { userRole } = useUser();

  const [projects, setProjects] = useState([]);

  const firstName =
    localStorage.getItem("firstname") || "";

  const lastName =
    localStorage.getItem("lastname") || "";

  const role =
    localStorage.getItem("role") || userRole;

  const profilePicture =
    localStorage.getItem("profilePicture");
    console.log("Profile Picture:", profilePicture);

  useEffect(() => {
    if (
      userRole?.toUpperCase() ===
      "INTERNAL_GUIDE"
    ) {
      const guideId =
        localStorage.getItem("userId");

      if (guideId) {
        InternalGuideService.getProjectsAssigned(
          guideId
        )
          .then((res) =>
            setProjects(res.data)
          )
          .catch((err) =>
            console.error(
              "Error fetching projects:",
              err
            )
          );
      }
    }
  }, [userRole]);

  const renderLinks = () => {
    switch (userRole?.toUpperCase()) {
      case "ADMIN":
        return (
          <>
            <li>
              <Link
                className="sidebar-link"
                to="/adminDashboard"
              >
                Dashboard
              </Link>
            </li>

            <li>
              <Link
                className="sidebar-link"
                to="/manage-users"
              >
                Manage Users
              </Link>
            </li>

            <li>
              <Link
                className="sidebar-link"
                to="/assign-roles"
              >
                Assign Roles
              </Link>
            </li>

            <li>
              <Link
                className="sidebar-link"
                to="/upload-guidelines"
              >
                Upload Guidelines
              </Link>
            </li>

            <li>
              <Link
                className="sidebar-link"
                to="/pending-projects"
              >
                Pending Projects
              </Link>
            </li>
          </>
        );

      case "STUDENT":
        return (
          <>
            <li>
              <Link
                className="sidebar-link"
                to="/studentDashboard"
              >
                Dashboard
              </Link>
            </li>

            <li>
              <Link
                className="sidebar-link"
                to="/submit-project"
              >
                Submit Project Proposal
              </Link>
            </li>

            <li>
              <Link
                className="sidebar-link"
                to="/view-guidelines"
              >
                Access Project Guidelines
              </Link>
            </li>

            <li>
              <Link
                className="sidebar-link"
                to="/student-queries"
              >
                Raise Query
              </Link>
            </li>
          </>
        );

      case "HOD":
        return (
          <>
            <li>
              <Link
                className="sidebar-link"
                to="/hodDashboard"
              >
                Dashboard
              </Link>
            </li>

            <li>
              <Link
                className="sidebar-link"
                to="/approve-projects"
              >
                Approve Projects
              </Link>
            </li>
          </>
        );

      case "PROJECT_IN_CHARGE":
        return (
          <>
            <li>
              <Link
                className="sidebar-link"
                to="/project-in-chargeDashboard"
              >
                Dashboard
              </Link>
            </li>

            <li>
              <Link
                className="sidebar-link"
                to="/monitor-projects"
              >
                Monitor Projects
              </Link>
            </li>

            <li>
              <Link
                className="sidebar-link"
                to="/queries-dashboard"
              >
                Student Queries
              </Link>
            </li>
          </>
        );

      case "INTERNAL_GUIDE":
        return (
          <>
            <li>
              <Link
                className="sidebar-link"
                to="/internalGuideDashboard"
              >
                Dashboard
              </Link>
            </li>

            <li>
              <Link
                className="sidebar-link"
                to="/review-projects"
              >
                Review Project Submissions
              </Link>
            </li>

            <li>
              <Link
                className="sidebar-link"
                to="/monitor-progress"
              >
                Monitor Student Progress
              </Link>
            </li>

            <li>
              <span className="sidebar-link">
                Collaborate with Project In-Charge
              </span>

              <ul
                style={{
                  marginLeft: "15px",
                }}
              >
                {projects.length === 0 ? (
                  <li
                    style={{
                      fontSize: "0.9em",
                      color: "#ccc",
                    }}
                  >
                    No projects
                  </li>
                ) : (
                  projects.map((p) => (
                    <li key={p.projectId}>
                      <Link
                        className="sidebar-link"
                        to={`/collaborate/${p.projectId}`}
                      >
                        {p.projectTitle}
                      </Link>
                    </li>
                  ))
                )}
              </ul>
            </li>
          </>
        );

      default:
        return (
          <li className="no-role">
            No role assigned
          </li>
        );
    }
  };

  return (
    <div className="sidebar">
      <h2 className="sidebar-title">
        EduTrack
      </h2>

      <ul className="sidebar-list">
        {renderLinks()}

        <li>
          <Link
            className="sidebar-link"
            to="/logout"
          >
            Logout
          </Link>
        </li>
      </ul>

      {/* Profile Section */}
      <div className="sidebar-profile">
  <img
    src={
      profilePicture
        ? `http://localhost:8094/${profilePicture}`
        : "https://via.placeholder.com/120"
    }
    alt="Profile"
    className="sidebar-profile-pic"
  />

  <h4>{firstName} {lastName}</h4>

  <p>{role?.replaceAll("_", " ")}</p>
</div>
    </div>
  );
};

export default Sidebar;
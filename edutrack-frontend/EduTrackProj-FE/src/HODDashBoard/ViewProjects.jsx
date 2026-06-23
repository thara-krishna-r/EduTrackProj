import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import HODService from "../services/HODService";
import "../styles/CommonComponents.css";

const ViewProjects = () => {

  const [projects, setProjects] = useState([]);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {

    try {

      const response =
        await HODService.getReviewedProjects()

      setProjects(response.data);

    } catch (error) {

      console.error(
        "Error fetching approved projects",
        error
      );

    }
  };

  const getStatusBadge = (status) => {

    switch (status) {

      case "APPROVED":
        return (
          <span
            style={{
              color: "green",
              fontWeight: "bold",
            }}
          >
            APPROVED
          </span>
        );

      case "REJECTED":
        return (
          <span
            style={{
              color: "red",
              fontWeight: "bold",
            }}
          >
            REJECTED
          </span>
        );

      case "MODIFICATION_REQUIRED":
        return (
          <span
            style={{
              color: "orange",
              fontWeight: "bold",
            }}
          >
            CHANGES REQUESTED
          </span>
        );

      default:
        return status;
    }
  };

  return (
    <div className="monitor-projects">

      <Sidebar />

      <div className="monitor-projects-content">

        <Header title="Reviewed Projects" />

        <div className="dashboard-body">

          <h2 className="dashboard-title">
            Reviewed Projects
          </h2>

          <div className="table-container">

            <table className="users-table">

              <thead>

                <tr>

                  <th>ID</th>

                  <th>Title</th>

                  <th>Student</th>

                  <th>Guide</th>

                  <th>Status</th>

                  <th>Approval Date</th>

                  <th>Remarks</th>

                </tr>

              </thead>

              <tbody>

                {projects.length > 0 ? (

                  projects.map((project) => (

                    <tr
                      key={project.projectId}
                    >

                      <td>
                        {project.projectId}
                      </td>

                      <td>
                        {project.projectTitle}
                      </td>

                      <td>
                        {project.student
                          ? `${project.student.firstname} ${project.student.lastname}`
                          : "N/A"}
                      </td>

                      <td>
                        {project.guide
                          ? `${project.guide.firstname} ${project.guide.lastname}`
                          : "Not Assigned"}
                      </td>

                      <td>
                        {getStatusBadge(
                          project.status
                        )}
                      </td>

                      <td>
                        {project.approvalDate
                          ? new Date(
                              project.approvalDate
                            ).toLocaleString()
                          : "-"}
                      </td>

                      <td>
                        {project.comments ||
                          "-"}
                      </td>

                    </tr>

                  ))

                ) : (

                  <tr>

                    <td
                      colSpan="7"
                      style={{
                        textAlign: "center",
                      }}
                    >
                      No reviewed projects found
                    </td>

                  </tr>

                )}

              </tbody>

            </table>

          </div>

          <div
            style={{
              marginTop: "20px",
            }}
          >

            <button
              className="cancel-btn"
              onClick={() =>
                window.location.href =
                  "/hodDashboard"
              }
            >
              ⬅ Back To Dashboard
            </button>

          </div>

        </div>

      </div>

    </div>
  );
};

export default ViewProjects;
import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import HODService from "../services/HODService";

const ApproveProjects = () => {

  const [projects, setProjects] = useState([]);
  const [comments, setComments] = useState({});

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = () => {
    const hodId = localStorage.getItem("facultyId");

    HODService.getPendingProjects(hodId)
      .then((res) => {
        setProjects(res.data);
      })
      .catch((err) => {
        console.error(err);
      });
  };

  const handleApprove = async (projectId) => {
    try {

      await HODService.approveProject(projectId);

      alert("Project Approved");

      loadProjects();

    } catch (error) {

      console.error(error);

      alert("Approval failed");

    }
  };

  const handleReject = async (projectId) => {

    const reason = comments[projectId];

    if (!reason || reason.trim() === "") {

      alert("Please enter rejection reason");

      return;
    }

    try {

      await HODService.rejectProject(
        projectId,
        reason
      );

      alert("Project Rejected");

      loadProjects();

    } catch (error) {

      console.error(error);

      alert("Reject failed");

    }
  };

  const handleModification = async (
    projectId
  ) => {

    const reason = comments[projectId];

    if (!reason || reason.trim() === "") {

      alert("Please enter modification comments");

      return;
    }

    try {

      await HODService.requestModification(
        projectId,
        reason
      );

      alert("Modification requested");

      loadProjects();

    } catch (error) {

      console.error(error);

      alert("Operation failed");

    }
  };

  return (
    <div className="monitor-projects">

      <Sidebar />

      <div className="monitor-projects-content">

        <Header title="Approve Projects" />

        <div className="dashboard-body">

          <table className="users-table">

            <thead>

              <tr>

                <th>ID</th>

                <th>Title</th>

                <th>Student</th>

                <th>Status</th>

                <th>Comments</th>

                <th>Actions</th>

              </tr>

            </thead>

            <tbody>

              {projects.length > 0 ? (

                projects.map((project) => (

                  <tr key={project.projectId}>

                    <td>{project.projectId}</td>

                    <td>{project.projectTitle}</td>

                    <td>
                      {project.student?.firstname}
                    </td>

                    <td>{project.status}</td>

                    <td>

                      <textarea
                        rows="3"
                        placeholder="Enter comments"
                        value={
                          comments[
                            project.projectId
                          ] || ""
                        }
                        onChange={(e) =>
                          setComments({
                            ...comments,
                            [project.projectId]:
                              e.target.value,
                          })
                        }
                      />

                    </td>

                    <td>

                      <button
                        className="edit-btn"
                        onClick={() =>
                          handleApprove(
                            project.projectId
                          )
                        }
                      >
                        Approve
                      </button>

                      <button
                        className="delete-btn"
                        style={{
                          marginLeft: "5px",
                        }}
                        onClick={() =>
                          handleReject(
                            project.projectId
                          )
                        }
                      >
                        Reject
                      </button>

                      <button
                        className="save-btn"
                        style={{
                          marginLeft: "5px",
                        }}
                        onClick={() =>
                          handleModification(
                            project.projectId
                          )
                        }
                      >
                        Request Changes
                      </button>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td
                    colSpan="6"
                    style={{
                      textAlign: "center",
                    }}
                  >
                    No pending projects found
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default ApproveProjects;
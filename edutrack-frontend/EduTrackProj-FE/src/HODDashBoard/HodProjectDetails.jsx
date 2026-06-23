import React, {
  useEffect,
  useState
} from "react";

import { useParams } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

import HODService from "../services/HODService";

const HodProjectDetails = () => {

  const { id } = useParams();

  const [project, setProject] =
    useState(null);

  const [comments, setComments] =
    useState("");

  useEffect(() => {

    loadProject();

  }, []);

  const loadProject = async () => {

    try {

      const response =
        await HODService.getProjectById(id);

      setProject(response.data);

    } catch (error) {

      console.error(error);

    }

  };

  const handleApprove = async () => {

    await HODService.approveProject(id);

    alert("Project Approved");

    loadProject();

  };

  const handleReject = async () => {

    if (!comments.trim()) {

      alert(
        "Please provide rejection reason"
      );

      return;
    }

    await HODService.rejectProject(
      id,
      comments
    );

    alert("Project Rejected");

    loadProject();

  };

  const handleModification =
    async () => {

      if (!comments.trim()) {

        alert(
          "Please provide modification comments"
        );

        return;
      }

      await HODService.requestModification(
        id,
        comments
      );

      alert(
        "Modification Request Sent"
      );

      loadProject();

    };

  if (!project)
    return <p>Loading...</p>;

  return (

    <div className="admin-dashboard">

      <Sidebar />

      <div className="admin-dashboard-content">

        <Header
          title="Project Review"
        />

        <div className="dashboard-body">

          <div className="user-details-card">

            <h2>
              {project.projectTitle}
            </h2>

            <hr />

            <p>
              <strong>
                Student:
              </strong>{" "}
              {
                project.student
                  ?.firstname
              }{" "}
              {
                project.student
                  ?.lastname
              }
            </p>

            <p>
              <strong>
                Guide:
              </strong>{" "}
              {project.guide
                ? `${project.guide.firstname} ${project.guide.lastname}`
                : "Not Assigned"}
            </p>

            <p>
              <strong>
                Status:
              </strong>{" "}
              {project.status}
            </p>

            <p>
              <strong>
                Description:
              </strong>
            </p>

            <p>
              {project.description}
            </p>

            {project.documentsLink && (

              <p>

                <strong>
                  Document:
                </strong>

                <br />

               <a
  href={`http://localhost:8094/documents/project-file/${project.documentsLink}`}
  target="_blank"
  rel="noreferrer"
>
  View Uploaded Document
</a>

              </p>

            )}

            <hr />

            <h3>
              HOD Remarks
            </h3>

            <textarea
              rows="5"
              value={comments}
              onChange={(e) =>
                setComments(
                  e.target.value
                )
              }
              placeholder="Enter comments..."
              style={{
                width: "100%",
                marginTop: "10px"
              }}
            />

            <div
              style={{
                marginTop: "20px",
                display: "flex",
                gap: "10px"
              }}
            >

              <button
                className="save-btn"
                onClick={
                  handleApprove
                }
              >
                Approve
              </button>

              <button
                className="delete-btn"
                onClick={
                  handleReject
                }
              >
                Reject
              </button>

              <button
                className="edit-btn"
                onClick={
                  handleModification
                }
              >
                Request Changes
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

};

export default HodProjectDetails;
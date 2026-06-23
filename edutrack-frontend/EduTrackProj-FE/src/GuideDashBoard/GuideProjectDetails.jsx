import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

import InternalGuideService from "../services/InternalGuideService";

const GuideProjectDetails = () => {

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
        await InternalGuideService.getProjectById(
          id
        );

      setProject(response.data);

    } catch (error) {

      console.error(error);

    }

  };

  const handleApprove = async () => {

    try {

      await InternalGuideService.approveReport(
        id
      );

      alert("Project Approved");

      loadProject();

    } catch (error) {

      console.error(error);

    }

  };

  const handleFeedback = async () => {

    if (!comments.trim()) {

      alert(
        "Please enter feedback comments"
      );

      return;

    }

    try {

      await InternalGuideService.addFeedback(
        id,
        comments
      );

      alert(
        "Feedback submitted successfully"
      );

      loadProject();

    } catch (error) {

      console.error(error);

    }

  };

  if (!project) {
    return <p>Loading...</p>;
  }

  return (

    <div className="admin-dashboard">

      <Sidebar />

      <div className="admin-dashboard-content">

        <Header
          title="Guide Review"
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
              {project.studentFirstName}{" "}
              {project.studentLastName}
            </p>

            <p>
              <strong>
                Guide:
              </strong>{" "}
              {project.guideName}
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
              Guide Feedback
            </h3>

            <textarea
              rows="5"
              value={comments}
              onChange={(e) =>
                setComments(
                  e.target.value
                )
              }
              placeholder="Enter feedback..."
              style={{
                width: "100%",
                marginTop: "10px",
              }}
            />

            <div
              style={{
                marginTop: "20px",
                display: "flex",
                gap: "10px",
              }}
            >

              <button
                className="save-btn"
                onClick={
                  handleApprove
                }
              >
                Approve Report
              </button>

              <button
                className="edit-btn"
                onClick={
                  handleFeedback
                }
              >
                Send Feedback
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

};

export default GuideProjectDetails;
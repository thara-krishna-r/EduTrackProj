import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import StudentService from "../services/StudentService";

const MyTasks = () => {

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  const studentId =
    localStorage.getItem("studentId");

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {

    try {

      setLoading(true);

      const response =
        await StudentService.getMyTasks(
          studentId
        );

      setTasks(response.data);

    } catch (error) {

      console.error(
        "Error loading tasks",
        error
      );

    } finally {

      setLoading(false);

    }

  };

  const updateStatus = async (
    taskId,
    status
  ) => {

    try {

      await StudentService.updateTaskStatus(
        taskId,
        status
      );

      loadTasks();

    } catch (error) {

      console.error(
        "Error updating task",
        error
      );

      alert(
        "Failed to update task status"
      );

    }

  };

  return (

    <div className="monitor-projects">

      <Sidebar />

      <div className="monitor-projects-content">

        <Header title="My Tasks" />

        <div className="dashboard-body">

          <h2>Assigned Tasks</h2>

          {loading ? (

            <p>Loading...</p>

          ) : tasks.length === 0 ? (

            <p>No tasks assigned yet.</p>

          ) : (

            <table className="users-table">

              <thead>

                <tr>

                  <th>Task ID</th>

                  <th>Title</th>

                  <th>Description</th>

                  <th>Priority</th>

                  <th>Status</th>

                  <th>Due Date</th>

                  <th>Action</th>

                </tr>

              </thead>

              <tbody>

                {tasks.map((task) => (

                  <tr key={task.taskId}>

                    <td>
                      {task.taskId}
                    </td>

                    <td>
                      {task.taskTitle}
                    </td>

                    <td>
                      {task.taskDescription ||
                        "-"}
                    </td>

                    <td>
                      {task.priority}
                    </td>

                    <td>

                      {task.status ===
                      "COMPLETED" ? (

                        <span
                          style={{
                            color: "green",
                            fontWeight:
                              "bold",
                          }}
                        >
                          COMPLETED
                        </span>

                      ) : task.status ===
                        "IN_PROGRESS" ? (

                        <span
                          style={{
                            color: "orange",
                            fontWeight:
                              "bold",
                          }}
                        >
                          IN PROGRESS
                        </span>

                      ) : (

                        <span
                          style={{
                            color: "blue",
                            fontWeight:
                              "bold",
                          }}
                        >
                          ASSIGNED
                        </span>

                      )}

                    </td>

                    <td>

                      {task.dueDate
                        ? new Date(
                            task.dueDate
                          ).toLocaleDateString()
                        : "-"}

                    </td>

                    <td>

                      {task.status ===
                        "ASSIGNED" && (

                        <button
                          className="edit-btn"
                          onClick={() =>
                            updateStatus(
                              task.taskId,
                              "IN_PROGRESS"
                            )
                          }
                        >
                          Start
                        </button>

                      )}

                      {task.status ===
                        "IN_PROGRESS" && (

                        <button
                          className="save-btn"
                          onClick={() =>
                            updateStatus(
                              task.taskId,
                              "COMPLETED"
                            )
                          }
                        >
                          Complete
                        </button>

                      )}

                      {task.status ===
                        "COMPLETED" && (

                        <span
                          style={{
                            color: "green",
                            fontWeight:
                              "bold",
                          }}
                        >
                          ✓ Done
                        </span>

                      )}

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

export default MyTasks;
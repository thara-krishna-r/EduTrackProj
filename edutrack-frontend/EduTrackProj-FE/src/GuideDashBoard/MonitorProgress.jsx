import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import InternalGuideService from "../services/InternalGuideService";
import { useNavigate } from "react-router-dom";

const MonitorProgress = () => {
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState("");
  const [tasks, setTasks] = useState([]);
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(false);
  const [students, setStudents] = useState([]);

  // ✅ New Task State
  const [newTask, setNewTask] = useState({
    taskTitle: "",
    taskDescription: "",
    priority: "MEDIUM",
    dueDate: "",
    assignedToId: "",
  });

  const navigate = useNavigate();

  // ✅ Fetch all projects for the logged-in guide
  useEffect(() => {
    const guideId = localStorage.getItem("userId");
    if (!guideId) return;

    InternalGuideService.getProjectsAssigned(guideId)
      .then((res) => setProjects(res.data))
      .catch((err) => console.error("Error fetching projects", err));
  }, []);

  // ✅ Fetch progress + tasks whenever a project is selected
  useEffect(() => {
    if (!selectedProject) return;

    setLoading(true);

    InternalGuideService.getProjectProgress(selectedProject)
      .then((res) => setProgress(res.data))
      .catch((err) => console.error("Error fetching progress", err));

    InternalGuideService.getTasks(selectedProject)
      .then((res) => setTasks(res.data))
      .catch((err) => console.error("Error fetching tasks", err))
      .finally(() => setLoading(false));

    // ✅ Fetch student assigned to this project
    InternalGuideService.getProjectById(selectedProject)
      .then((res) => {
        setStudents([
          {
            id: res.data.studentId,
            name: `${res.data.studentFirstName} ${res.data.studentLastName}`,
          },
        ]);
      })
      .catch((err) => console.error("Error fetching project details", err));
  }, [selectedProject]);

  // ✅ Handle new task input
  const handleChange = (e) => {
    setNewTask({ ...newTask, [e.target.name]: e.target.value });
  };

  // ✅ Submit new task
  const handleAssignTask = () => {
    if (!selectedProject || !newTask.taskTitle || !newTask.dueDate) {
      alert("Please fill in required fields");
      return;
    }

    InternalGuideService.assignTask(selectedProject, newTask)
      .then((res) => {
        setTasks([...tasks, res.data]); // add new task to list
        setNewTask({
          taskTitle: "",
          taskDescription: "",
          priority: "MEDIUM",
          dueDate: "",
          assignedToId: "",
        });
        alert("Task assigned successfully!");
      })
      .catch((err) => {
        console.error("Error assigning task:", err);
        alert("Failed to assign task");
      });
  };

  // ✅ Update task status
  const updateStatus = (taskId, status) => {
    InternalGuideService.updateTaskStatus(taskId, status)
      .then((res) => {
        setTasks((prev) =>
          prev.map((t) => (t.taskId === res.data.taskId ? res.data : t))
        );

        // refresh progress after updating task
        InternalGuideService.getProjectProgress(selectedProject).then((res) =>
          setProgress(res.data)
        );
      })
      .catch((err) => {
        console.error(err);
        alert("Failed to update status");
      });
  };

  return (
    <div className="monitor-projects">
      <Sidebar />

      <div className="monitor-projects-content">
        <Header title="Monitor Student Progress" />

        <div className="dashboard-body">
          <h2>Track Project Tasks</h2>

          {/* Project dropdown */}
          <div style={{ marginBottom: "20px" }}>
            <label>
              <strong>Select Project: </strong>
            </label>
            <select
              value={selectedProject}
              onChange={(e) => setSelectedProject(e.target.value)}
              style={{ marginLeft: "10px", padding: "6px" }}
            >
              <option value="">-- Choose Project --</option>
              {projects.map((p) => (
                <option key={p.projectId} value={p.projectId}>
                  #{p.projectId} - {p.projectTitle}
                </option>
              ))}
            </select>
          </div>

          {/* ✅ Show backend progress bar */}
          {selectedProject && progress && (
            <div style={{ marginBottom: "20px" }}>
              <p>
                <strong>Progress:</strong> {progress.progressPercent}%{" "}
                (Completed: {progress.completedTasks} / {progress.totalTasks})
              </p>
              <div
                style={{
                  width: "100%",
                  height: "20px",
                  background: "#ddd",
                  borderRadius: "8px",
                }}
              >
                <div
                  style={{
                    width: `${progress.progressPercent}%`,
                    height: "100%",
                    background:
                      progress.progressPercent === 100 ? "green" : "orange",
                    borderRadius: "8px",
                    transition: "width 0.5s",
                  }}
                />
              </div>
            </div>
          )}

          {/* ✅ New Task Form (inside same page) */}
          {selectedProject && (
            <div className="task-form" style={{ marginBottom: "30px" }}>
              <h3>Assign New Task</h3>
              <input
                type="text"
                name="taskTitle"
                value={newTask.taskTitle}
                onChange={handleChange}
                placeholder="Task Title"
                required
              />
              <textarea
                name="taskDescription"
                value={newTask.taskDescription}
                onChange={handleChange}
                placeholder="Task Description"
              />
              <select
                name="priority"
                value={newTask.priority}
                onChange={handleChange}
              >
                <option value="HIGH">High</option>
                <option value="MEDIUM">Medium</option>
                <option value="LOW">Low</option>
              </select>
              <input
                type="date"
                name="dueDate"
                value={newTask.dueDate}
                onChange={handleChange}
                required
              />
              <select
                name="assignedToId"
                value={newTask.assignedToId}
                onChange={handleChange}
              >
                <option value="">-- Assign to Student --</option>
                {students.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
              <button onClick={handleAssignTask}>Assign Task</button>
            </div>
          )}

          {/* Tasks table */}
          {loading ? (
            <p>Loading tasks...</p>
          ) : tasks.length === 0 ? (
            <p>No tasks found for this project.</p>
          ) : (
            <table className="users-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Description</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Due Date</th>
                </tr>
              </thead>
              <tbody>
                {tasks.map((t) => (
                  <tr key={t.taskId}>
                    <td>{t.taskId}</td>
                    <td>{t.taskTitle}</td>
                    <td>{t.taskDescription || "—"}</td>
                    <td>{t.priority}</td>
                    <td>{t.status}</td>
                    <td>
                      {t.dueDate
                        ? new Date(t.dueDate).toLocaleDateString()
                        : "—"}
                    </td>
                    
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {/* Back button */}
          <div style={{ marginTop: "20px", textAlign: "center" }}>
            <button
              onClick={() => navigate("/internalGuideDashboard")}
              style={{
                padding: "10px 20px",
                background: "#2c3e50",
                color: "#fff",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              ⬅ Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MonitorProgress;

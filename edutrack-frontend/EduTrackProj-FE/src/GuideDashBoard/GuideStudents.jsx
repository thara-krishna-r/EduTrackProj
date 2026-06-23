import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import InternalGuideService from "../services/InternalGuideService";

const GuideStudents = () => {
  const { projectId } = useParams();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  // form fields
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [priority, setPriority] = useState("MEDIUM");
  const [dueDate, setDueDate] = useState("");
  const [students, setStudents] = useState([]);
  const [assignedTo, setAssignedTo] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    if (!projectId) return;
    setLoading(true);

    // ✅ Fetch tasks
    InternalGuideService.getTasks(projectId)
      .then((res) => setTasks(res.data))
      .catch((err) => console.error("Error fetching tasks", err));

    // ✅ Fetch project info to get student(s)
    const guideId = localStorage.getItem("userId");
    InternalGuideService.getProjectsAssigned(guideId)
      .then((res) => {
        const project = res.data.find(
          (p) => p.projectId.toString() === projectId
        );
        if (project?.studentId) {
          setStudents([
            {
              studentId: project.studentId,
              firstName: project.studentFirstName,
              lastName: project.studentLastName,
            },
          ]);
          setAssignedTo(project.studentId); // default select student
        }
      })
      .catch((err) =>
        console.error("Error fetching students for project", err)
      )
      .finally(() => setLoading(false));
  }, [projectId]);

  // ✅ Add new task
  const addTask = () => {
    if (!title.trim()) {
      alert("Task title is required");
      return;
    }
    if (!dueDate) {
      alert("Due date is required");
      return;
    }
    if (!assignedTo) {
      alert("Please select a student");
      return;
    }

    const task = {
      taskTitle: title,
      taskDescription: desc,
      priority,
      dueDate, // yyyy-MM-dd string
      assignedToId: assignedTo, // ✅ match backend DTO
    };

    InternalGuideService.assignTask(projectId, task)
      .then((res) => {
        setTasks([...tasks, res.data]);
        setTitle("");
        setDesc("");
        setPriority("MEDIUM");
        setDueDate("");
        setAssignedTo(students[0]?.studentId || "");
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
        <Header title={`Guide Students — Project #${projectId}`} />
        <div className="dashboard-body">
          <h2>Assigned Tasks</h2>

          {/* ✅ New Task Form */}
          <div style={{ marginBottom: "20px" }}>
            <input
              type="text"
              placeholder="Task Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={{ marginRight: "10px", padding: "6px" }}
            />
            <input
              type="text"
              placeholder="Task Description"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              style={{ marginRight: "10px", padding: "6px" }}
            />
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              style={{ marginRight: "10px", padding: "6px" }}
            >
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
            </select>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              style={{ marginRight: "10px", padding: "6px" }}
            />
            {/* ✅ Student dropdown */}
            <select
              value={assignedTo}
              onChange={(e) => setAssignedTo(e.target.value)}
              style={{ marginRight: "10px", padding: "6px" }}
            >
              <option value="">-- Select Student --</option>
              {students.map((s) => (
                <option key={s.studentId} value={s.studentId}>
                  {s.firstName} {s.lastName}
                </option>
              ))}
            </select>
            <button onClick={addTask}>Assign Task</button>
          </div>

          {/* ✅ Task List */}
          {loading ? (
            <p>Loading...</p>
          ) : tasks.length === 0 ? (
            <p>No tasks assigned yet</p>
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
                  <th>Assigned To</th>
                  <th>Action</th>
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
                    <td>{t.studentName || "—"}</td>
                    <td>
                      <button
                        disabled={t.status === "IN_PROGRESS"}
                        onClick={() => updateStatus(t.taskId, "IN_PROGRESS")}
                      >
                        Start
                      </button>{" "}
                      <button
                        disabled={t.status === "COMPLETED"}
                        onClick={() => updateStatus(t.taskId, "COMPLETED")}
                      >
                        Complete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {/* ✅ Back button */}
          <div style={{ marginTop: "20px" }}>
            <button
              onClick={() => navigate("/review-projects")}
              style={{
                padding: "10px 20px",
                background: "#2c3e50",
                color: "#fff",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              ⬅ Back to Review Projects
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuideStudents;

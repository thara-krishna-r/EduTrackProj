package com.edutrack.edutrack_backend.dto;

import com.edutrack.edutrack_backend.entity.Task;

public class TaskDto {
    private Long taskId;
    private String taskTitle;
    private String taskDescription;
    private String priority;
    private String status;
    private String dueDate;
    private String studentName;

    public TaskDto(Task task) {
        this.taskId = task.getTaskId();
        this.taskTitle = task.getTaskTitle();
        this.taskDescription = task.getTaskDescription();
        this.priority = task.getPriority();
        this.status = task.getStatus();
        this.dueDate = task.getDueDate() != null ? task.getDueDate().toString() : null;
        this.studentName = task.getAssignedTo() != null
                ? task.getAssignedTo().getFirstname() + " " + task.getAssignedTo().getLastname()
                : null;
    }

    // Getters and setters
    public Long getTaskId() { return taskId; }
    public void setTaskId(Long taskId) { this.taskId = taskId; }

    public String getTaskTitle() { return taskTitle; }
    public void setTaskTitle(String taskTitle) { this.taskTitle = taskTitle; }

    public String getTaskDescription() { return taskDescription; }
    public void setTaskDescription(String taskDescription) { this.taskDescription = taskDescription; }

    public String getPriority() { return priority; }
    public void setPriority(String priority) { this.priority = priority; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getDueDate() { return dueDate; }
    public void setDueDate(String dueDate) { this.dueDate = dueDate; }

    public String getStudentName() { return studentName; }
    public void setStudentName(String studentName) { this.studentName = studentName; }
}

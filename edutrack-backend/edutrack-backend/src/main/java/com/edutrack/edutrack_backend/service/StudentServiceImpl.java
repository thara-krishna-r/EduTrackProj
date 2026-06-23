package com.edutrack.edutrack_backend.service;

import com.edutrack.edutrack_backend.dto.QueryRequestDto;
import com.edutrack.edutrack_backend.dto.TaskDto;
import com.edutrack.edutrack_backend.entity.*;
import com.edutrack.edutrack_backend.exceptions.ResourceNotFoundException;
import com.edutrack.edutrack_backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class StudentServiceImpl implements StudentService {

    @Autowired private ProjectRepository projectRepository;
    @Autowired private UserRepository userRepository;
    @Autowired private FeedbackRepository feedbackRepository;
    @Autowired private NotificationRepository notificationRepository;
    @Autowired private ProjectCategoryRepository categoryRepository;
    @Autowired private TagRepository tagRepository;
    @Autowired private ProjectTeamRepository projectTeamRepository;
    @Autowired private ProjectTagRepository projectTagRepository;
    @Autowired private ActivityLogRepository activityLogRepository;
    @Autowired private AuditLogRepository auditLogRepository;
    @Autowired private TaskRepository taskRepository;

    // ------------------ Activity Log ------------------
    private void logActivity(User user, String actionType, Long targetId, String description, String ip) {
        ActivityLog log = new ActivityLog(user, actionType, targetId, description, LocalDateTime.now(), ip);
        activityLogRepository.save(log);
    }

    // ------------------ Audit Log ------------------
    private void logAudit(User user, String actionType, String tableName, Long recordId, String oldValue, String newValue) {
        if(oldValue != null && oldValue.length() > 1000) oldValue = oldValue.substring(0, 1000);
        if(newValue != null && newValue.length() > 1000) newValue = newValue.substring(0, 1000);
        AuditLog audit = new AuditLog(user, actionType, tableName, recordId,
                oldValue != null ? oldValue : "", newValue != null ? newValue : "", LocalDateTime.now());
        auditLogRepository.save(audit);
    }

    // ------------------ Submit Project ------------------
    @Override
    public Project submitProject(Long studentId, String title, String desc,
                                 String categoryName, String categoryDescription,
                                 MultipartFile file, List<Long> tagIds,
                                 boolean isTeamProject, List<String> teamMembers) throws IOException {

        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        ProjectCategory category = categoryRepository.findByCategoryName(categoryName)
                .orElseGet(() -> {
                    ProjectCategory newCategory = new ProjectCategory();
                    newCategory.setCategoryName(categoryName);
                    newCategory.setCategoryDescription(categoryDescription);
                    return categoryRepository.save(newCategory);
                });

        Project project = new Project();
        project.setStudent(student);
        project.setProjectTitle(title);
        project.setDescription(desc);
        project.setCategory(category);
        project.setStatus("SUBMITTED");
        project.setSubmissionDate(LocalDateTime.now());
        project.setComments("No comments yet");

        if (file != null && !file.isEmpty()) {
            String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();
            Path filePath = Paths.get("C:/Users/unnik/Projects/uploads/" + fileName);
            Files.createDirectories(filePath.getParent());
            Files.write(filePath, file.getBytes());
            project.setDocumentsLink(fileName);
        }

        Project savedProject = projectRepository.save(project);

        // Save tags
        for (Long tagId : tagIds) {
            Tag tag = tagRepository.findById(tagId)
                    .orElseThrow(() -> new RuntimeException("Tag not found"));
            projectTagRepository.save(new ProjectTag(savedProject, tag));
        }
        
        

        // Handle team project
        if (isTeamProject && teamMembers != null && !teamMembers.isEmpty()) {
            for (String email : teamMembers) {
                User teammate = userRepository.findByEmail(email);
                if (teammate == null) throw new RuntimeException("User not found: " + email);

                ProjectTeam teamEntry = new ProjectTeam();
                teamEntry.setProject(savedProject);
                teamEntry.setStudent(teammate);
                teamEntry.setRoleInTeam("MEMBER");
                teamEntry.setJoinedAt(LocalDateTime.now());
                projectTeamRepository.save(teamEntry);

                createNotification(teammate, savedProject, "Team Project",
                        "You have been added to the team for project: " + savedProject.getProjectTitle());

                logActivity(teammate, "TEAM_ADD", savedProject.getProjectId(),
                        "Added to project team: " + savedProject.getProjectTitle(), "127.0.0.1");

                // Audit log for team addition
                logAudit(teammate, "INSERT", "project_team", teamEntry.getTeamId(),
                        null, "Added to team for project: " + savedProject.getProjectTitle());
            }

            // Add submitting student as LEADER
            ProjectTeam leaderEntry = new ProjectTeam();
            leaderEntry.setProject(savedProject);
            leaderEntry.setStudent(student);
            leaderEntry.setRoleInTeam("LEADER");
            leaderEntry.setJoinedAt(LocalDateTime.now());
            projectTeamRepository.save(leaderEntry);
        }

        createNotification(student, savedProject, "Project Submission",
                "Your project '" + savedProject.getProjectTitle() + "' was submitted successfully.");

        // Log activity and audit
        logActivity(student, "CREATE", savedProject.getProjectId(),
                "Submitted project: " + savedProject.getProjectTitle(), "127.0.0.1");
        logAudit(student, "INSERT", "project", savedProject.getProjectId(), null, savedProject.toString());

        return savedProject;
    }

    // ------------------ Update Project ------------------
    @Override
    public Project updateProject(Long studentId, Long projectId, String title, String desc, MultipartFile file)
            throws IOException, ResourceNotFoundException {

        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found"));

        if (!project.getStudent().getId().equals(studentId))
            throw new IllegalStateException("Unauthorized to update this project");

        String oldValue = project.toString();
        project.setProjectTitle(title);
        project.setDescription(desc);

        if (file != null && !file.isEmpty()) {
            String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();
            Path filePath = Paths.get("C:/Users/unnik/Projects/uploads/" + fileName);
            Files.write(filePath, file.getBytes());
            project.setDocumentsLink(fileName);
        }

        Project updatedProject = projectRepository.save(project);

        logActivity(project.getStudent(), "UPDATE", updatedProject.getProjectId(),
                "Updated project: " + updatedProject.getProjectTitle(), "127.0.0.1");
        logAudit(project.getStudent(), "UPDATE", "project", updatedProject.getProjectId(), oldValue, updatedProject.toString());

        return updatedProject;
    }

    // ------------------ Raise Query ------------------
    @Override
    public Feedback raiseQuery(QueryRequestDto dto) throws ResourceNotFoundException {

        Project project = projectRepository.findById(dto.getProjectId())
                .orElseThrow(() -> new ResourceNotFoundException("Project not found"));

        User student = userRepository.findById(dto.getStudentId())
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));

        Feedback query = new Feedback();
        query.setProject(project);
        query.setStudent(student);
        query.setFeedbackText(dto.getFeedbackText());
        query.setParentQuery(null);

        Feedback savedQuery = feedbackRepository.save(query);

        logActivity(student, "CREATE", savedQuery.getFeedbackId(),
                "Raised a query on project: " + project.getProjectTitle(), "127.0.0.1");
        logAudit(student, "INSERT", "feedback", savedQuery.getFeedbackId(), null, savedQuery.toString());

        return savedQuery;
    }

    // ------------------ Get Projects ------------------
    @Override
    public List<Project> getProjectsByStudent(Long studentId) {
        return projectRepository.findByStudent_Id(studentId);
    }

    @Override
    public Project getProjectById(Long studentId, Long projectId) throws ResourceNotFoundException {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found"));
        if (!project.getStudent().getId().equals(studentId))
            throw new IllegalStateException("Unauthorized");
        return project;
    }

    @Override
    public List<Feedback> getFeedback(Long studentId, Long projectId) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new RuntimeException("Project not found"));
        if (!project.getStudent().getId().equals(studentId))
            throw new IllegalStateException("Unauthorized");
        return feedbackRepository.findByProject_ProjectId(projectId);
    }

    @Override
    public List<Feedback> getQueries(Long projectId) throws ResourceNotFoundException {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found"));
        return feedbackRepository.findByProjectAndParentQueryIsNull(project);
    }

 // ------------------ Notifications ------------------
    @Override
    public List<Notification> getNotifications(Long studentId) {
        return notificationRepository.findByUser_Id(studentId);
    }

    @Override
    public Notification markNotificationAsRead(Long notificationId, Long studentId) {
        Notification notification = notificationRepository.findById(notificationId)
                .orElseThrow(() -> new RuntimeException("Notification not found"));
        if (!notification.getUser().getId().equals(studentId))
            throw new RuntimeException("Unauthorized");

        notification.setRead(true);
        notification.setUpdatedAt(LocalDateTime.now());
        Notification updated = notificationRepository.save(notification);

        logAudit(notification.getUser(), "UPDATE", "notification", notification.getNotificationId(),
                "Unread", "Read");

        return updated;
    }

    // ------------------ Create Notification ------------------
    private void createNotification(User student, Project project, String type, String message) {
        Notification notification = new Notification();
        notification.setUser(student);
        notification.setProject(project);
        notification.setType((type != null && !type.isBlank()) ? type : "General Notification");
        notification.setMessage((message != null && !message.isBlank())
                ? message
                : "You have a new update regarding your project: " + project.getProjectTitle());
        notification.setCreatedAt(LocalDateTime.now());
        notification.setUpdatedAt(LocalDateTime.now());
        notification.setRead(false);
        notificationRepository.save(notification);

        logAudit(student, "INSERT", "notification", notification.getNotificationId(), null, notification.toString());
    }
    
    public List<TaskDto>
    getTasksByStudent(
            Long studentId) {

        return taskRepository
                .findByAssignedTo_Id(studentId)
                .stream()
                .map(TaskDto::new)
                .toList();
    }
    
    @Override
    public Task updateTaskStatus(
            Long taskId,
            String status) {

        Task task =
                taskRepository.findById(taskId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Task not found"
                                ));

        task.setStatus(status);

        return taskRepository.save(task);
    }
}

package com.edutrack.edutrack_backend.service;

import com.edutrack.edutrack_backend.dto.*;
import com.edutrack.edutrack_backend.entity.Feedback;
import com.edutrack.edutrack_backend.entity.Project;
import com.edutrack.edutrack_backend.entity.ProjectApproval;
import com.edutrack.edutrack_backend.entity.Report;
import com.edutrack.edutrack_backend.entity.Task;
import com.edutrack.edutrack_backend.entity.User;
import com.edutrack.edutrack_backend.repository.FeedbackRepository;
import com.edutrack.edutrack_backend.repository.ProjectApprovalRepository;
import com.edutrack.edutrack_backend.repository.ProjectRepository;
import com.edutrack.edutrack_backend.repository.TaskRepository;
import com.edutrack.edutrack_backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class InternalGuideServiceImpl implements InternalGuideService
{
    @Autowired
    private ProjectRepository projectRepository;
    @Autowired
    private TaskRepository taskRepository;
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private FeedbackRepository feedbackRepository;
    
    @Autowired
    private NotificationService notificationService;
    
    @Autowired
    private ProjectApprovalRepository projectApprovalRepository;
    
    @Autowired
    ReportService reportService;

    public List<ProjectResponse> getAssignedProjects(Long guideId) {
        List<Project> projects = projectRepository.findByGuide_Id(guideId);
        List<ProjectResponse> responses = projects.stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());

        System.out.println("Projects assigned: " + responses);
        return responses;
    }


    public List<ProjectResponse> getPendingFeedback(Long guideId) {
        List<Project> projects = projectRepository.findByGuide_IdAndStatus(guideId, "PENDING_FEEDBACK");
        return projects.stream().map(this::mapToDto).collect(Collectors.toList());
    } 
    
    public ProjectResponse approveReport(Long projectId) {

        Project project = projectRepository.findById(projectId)
                .orElseThrow(() ->
                        new RuntimeException("Project not found"));

        project.setStatus("REPORT_APPROVED");
        project.setApprovalDate(LocalDateTime.now());

        projectRepository.save(project);

        ProjectApproval approval =
                new ProjectApproval();

        approval.setProject(project);

        approval.setApprover(
                project.getGuide()
        );

        approval.setApprovalStatus(
                "APPROVED"
        );

        approval.setComments(
                "Report approved by Internal Guide"
        );

        approval.setApprovalDate(
                LocalDateTime.now()
        );

        approval.setNextStage(
                "HOD_REVIEW"
        );

        projectApprovalRepository.save(
                approval
        );
        
        Report report = new Report();

        report.setProject(project);

        report.setGeneratedBy(
                project.getGuide()
        );

        report.setReportName(
                "Guide Approval"
        );

        report.setReportDescription(
                "Guide approved project report"
        );

        report.setReportData(
                "Project: " + project.getProjectTitle()
                + "\nStudent: "
                + project.getStudent().getFirstname()
                + " "
                + project.getStudent().getLastname()
                + "\nStatus: REPORT_APPROVED"
        );

        report.setFilePath("N/A");

        reportService.createReport(report);
        notificationService.createNotification(
                project.getStudent(),
                project,
                "REPORT_APPROVED",
                "Your report for project '"
                        + project.getProjectTitle()
                        + "' has been approved by your guide."
        );

        return mapToDto(project);
    }
    public ProjectResponse addFeedback(
            Long projectId,
            String comments) {

        Project project = projectRepository.findById(projectId)
                .orElseThrow(() ->
                        new RuntimeException("Project not found"));

        project.setComments(comments);
        project.setStatus("FEEDBACK_GIVEN");

        notificationService.createNotification(
                project.getStudent(),
                project,
                "GUIDE_FEEDBACK",
                "Guide requested changes: "
                        + comments
        );

        projectRepository.save(project);
        
        ProjectApproval approval =
                new ProjectApproval();

        approval.setProject(project);

        approval.setApprover(
                project.getGuide()
        );

        approval.setApprovalStatus(
                "REJECTED"
        );

        approval.setComments(
                comments
        );

        approval.setApprovalDate(
                LocalDateTime.now()
        );

        approval.setNextStage(
                "RESUBMISSION"
        );

        projectApprovalRepository.save(
                approval
        );
        
        Report report = new Report();

        report.setProject(project);

        report.setGeneratedBy(
                project.getGuide()
        );

        report.setReportName(
                "Guide Feedback"
        );

        report.setReportDescription(
                comments
        );

        report.setReportData(
                "Feedback issued by guide"
        );

        report.setFilePath("N/A");

        reportService.createReport(report);
        
     // Save in feedback table
        Feedback feedback = new Feedback();

        feedback.setProject(project);

        feedback.setFaculty(project.getGuide());

        feedback.setFeedbackText(comments);

        feedback.setCreatedAt(LocalDateTime.now());

        feedbackRepository.save(feedback);

        notificationService.createNotification(
                project.getStudent(),
                project,
                "GUIDE_FEEDBACK",
                "Guide requested changes: " + comments
        );

        projectRepository.save(project);

        return mapToDto(project);
    }
    private ProjectResponse mapToDto(Project p)
    {
        ProjectResponse dto = new ProjectResponse();
        dto.setProjectId(p.getProjectId());
        dto.setProjectTitle(p.getProjectTitle());
        dto.setDescription(p.getDescription());
        dto.setStatus(p.getStatus());
        dto.setSubmissionDate(p.getSubmissionDate());
        dto.setApprovalDate(p.getApprovalDate());
        dto.setComments(p.getComments()); dto.setDocumentsLink(p.getDocumentsLink());
        if (p.getStudent() != null) {
            dto.setStudentId(p.getStudent().getId());
            dto.setStudentFirstName(p.getStudent().getFirstname());
            dto.setStudentLastName(p.getStudent().getLastname());
        } if (p.getGuide() != null) {
            dto.setGuideId(p.getGuide().getId());
            dto.setGuideName(p.getGuide().getFirstname() + " " + p.getGuide().getLastname());
        }
        return dto;
    }

    public Task assignTask(Long projectId, TaskCreateDto dto) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new RuntimeException("Project not found"));

        Task task = new Task();
        task.setTaskTitle(dto.getTaskTitle());
        task.setTaskDescription(dto.getTaskDescription());
        task.setPriority(dto.getPriority());
        task.setStatus("ASSIGNED");

        // ✅ Correct parsing for LocalDate
        if (dto.getDueDate() != null && !dto.getDueDate().isBlank()) {
            task.setDueDate(LocalDate.parse(dto.getDueDate())); // "yyyy-MM-dd"
        }

        // ✅ set project
        task.setProject(project);

        // ✅ fetch assigned student
        if (dto.getAssignedToId() != null) {
            User student = userRepository.findById(dto.getAssignedToId())
                    .orElseThrow(() -> new RuntimeException("Student not found"));
            task.setAssignedTo(student);
        }
        
        notificationService.createNotification(
                project.getStudent(),
                project,
                "TASK_ASSIGNED",
                "A new task has been assigned: "
                        + dto.getTaskTitle()
        );

        return taskRepository.save(task);
    }




    public List<TaskDto> getTasksForProject(Long projectId) {
        return taskRepository.findByProject_ProjectId(projectId)
                .stream()
                .map(TaskDto::new)
                .toList();
    }

    public Task updateTaskStatus(Long taskId, String status) {
        Task task = taskRepository.findById(taskId) .orElseThrow(() -> new RuntimeException("Task not found"));
        task.setStatus(status);
        return taskRepository.save(task);
    }
    public ProgressResponseDto getProjectProgress(Long projectId) {
        List<Task> tasks = taskRepository.findByProject_ProjectId(projectId);

        int total = tasks.size();
        int completed = (int) tasks.stream().filter(t -> "COMPLETED".equalsIgnoreCase(t.getStatus())).count();
        int inProgress = (int) tasks.stream().filter(t -> "IN_PROGRESS".equalsIgnoreCase(t.getStatus())).count();
        int pending = total - completed - inProgress;

        ProgressResponseDto dto = new ProgressResponseDto();
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new RuntimeException("Project not found"));

        dto.setProjectId(project.getProjectId());
        dto.setProjectTitle(project.getProjectTitle());
        dto.setTotalTasks(total);
        dto.setCompletedTasks(completed);
        dto.setInProgressTasks(inProgress);
        dto.setPendingTasks(pending);
        dto.setProgressPercent(total == 0 ? 0 : (completed * 100 / total));

        return dto;
    }
    public ProjectResponse updateComments(Long projectId, String comments) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new RuntimeException("Project not found"));
        project.setComments(comments);
        projectRepository.save(project);
        return mapToDto(project);
    }

    public String getComments(Long projectId) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new RuntimeException("Project not found"));
        return project.getComments();
    }
    public List<CollaborationDTO> getCollaborationMessages(Long projectId) {
        return feedbackRepository.findByProject_ProjectIdAndParentQueryIsNull(projectId)
                .stream()
                .map(CollaborationDTO::new)
                .toList();
    }

    public CollaborationDTO addCollaborationMessage(Long projectId, Long userId, String role, String feedbackText) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new RuntimeException("Project not found"));
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Feedback feedback = new Feedback();
        feedback.setProject(project);
        feedback.setFeedbackText(feedbackText);
        feedback.setCreatedAt(LocalDateTime.now());

        if ("STUDENT".equalsIgnoreCase(role)) {
            feedback.setStudent(user);
        } else {
            feedback.setFaculty(user);
        }

        Feedback saved = feedbackRepository.save(feedback);
        return new CollaborationDTO(saved);
    }
    public ProjectResponse getProjectById(Long projectId) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new RuntimeException("Project not found"));
        return mapToDto(project);
    }

}


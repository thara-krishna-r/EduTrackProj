package com.edutrack.edutrack_backend.service;

import com.edutrack.edutrack_backend.entity.Project;
import com.edutrack.edutrack_backend.entity.ProjectApproval;
import com.edutrack.edutrack_backend.entity.Report;
import com.edutrack.edutrack_backend.entity.User;
import com.edutrack.edutrack_backend.repository.ActivityLogRepository;
import com.edutrack.edutrack_backend.repository.ProjectApprovalRepository;
import com.edutrack.edutrack_backend.repository.ProjectRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class HODServiceImpl implements HODService{
    @Autowired
    private ProjectRepository projectRepository;
    @Autowired
    private ActivityLogRepository activityLogRepository; // Optional: log HOD actions
    
    @Autowired
    NotificationService notificationService;
    
    @Autowired
    private ProjectApprovalRepository projectApprovalRepository;
    
    @Autowired
    ReportService reportService;

    // ------------------ Helper for activity logging ------------------
    private void logActivity(User hod, String actionType, Long projectId, String description) {
        // You can replace "127.0.0.1" with real IP if available
        activityLogRepository.save(new com.edutrack.edutrack_backend.entity.ActivityLog(
                hod, actionType, projectId, description, LocalDateTime.now(), "127.0.0.1"
        ));
    }

    @Override
    public List<Project> getPendingProjects() {
        return projectRepository.findByStatus("PENDING");
    }

    @Override
    public Project approveProject(Long id) {

        Project project = projectRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Project not found with id: " + id));

        project.setStatus("APPROVED");
        project.setApprovalDate(LocalDateTime.now());

        Project savedProject =
                projectRepository.save(project);

        ProjectApproval approval =
                new ProjectApproval();

        approval.setProject(savedProject);

        approval.setApprover(
                savedProject.getHod()
        );

        approval.setApprovalStatus(
                "APPROVED"
        );

        approval.setComments(
                "Approved by HOD"
        );

        approval.setApprovalDate(
                LocalDateTime.now()
        );

        approval.setNextStage(
                "COMPLETED"
        );

        projectApprovalRepository.save(
                approval
        );
        
        Report report = new Report();

        report.setProject(project);

        report.setGeneratedBy(
                project.getHod()
        );

        report.setReportName(
                "Final Approval"
        );

        report.setReportDescription(
                "Project approved by HOD"
        );

        report.setReportData(
                "Project reached final approval stage"
        );

        report.setFilePath("N/A");

        reportService.createReport(report);

        notificationService.createNotification(
                savedProject.getStudent(),
                savedProject,
                "PROJECT_APPROVED",
                "Your project has been approved by HOD."
        );

        return savedProject;
    }
    
    @Override
    public Project rejectProject(Long id, String comments) {

        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Project not found"));

        project.setStatus("REJECTED");
        project.setComments(comments);
        project.setApprovalDate(LocalDateTime.now());

        notificationService.createNotification(
                project.getStudent(),
                project,
                "PROJECT_REJECTED",
                "Your project has been rejected. Reason: "
                + comments
        );
        
        ProjectApproval approval =
                new ProjectApproval();

        approval.setProject(project);

        approval.setApprover(
                project.getHod()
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
                project.getHod()
        );

        report.setReportName(
                "Project Rejected"
        );

        report.setReportDescription(
                comments
        );

        report.setReportData(
                "Rejected by HOD"
        );

        report.setFilePath("N/A");

        reportService.createReport(report);

        return projectRepository.save(project);
    }
    
    @Override
    public Project requestModification(
            Long id,
            String comments) {

        Project project = projectRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Project not found"));

        project.setStatus("MODIFICATION_REQUIRED");

        project.setComments(comments);
        project.setApprovalDate(LocalDateTime.now());

        notificationService.createNotification(
                project.getStudent(),
                project,
                "MODIFICATION_REQUIRED",
                "HOD requested changes: " + comments
        );

        return projectRepository.save(project);
    }
    @Override
    public long getPendingCount() {
        return projectRepository.countByStatus("PENDING");
    }

    @Override
    public long getActiveCount() {
        return projectRepository.countByStatus("APPROVED");
    }

    @Override
    public List<Project> getActiveProjects() {
        return projectRepository.findByStatus("APPROVED");
    }

    @Override
    public long getRejectedCount() {
        return projectRepository.countByStatus("REJECTED");
    }

    @Override
    public List<Project> getRejectedProjects() {
        return projectRepository.findByStatus("REJECTED");
    }
}

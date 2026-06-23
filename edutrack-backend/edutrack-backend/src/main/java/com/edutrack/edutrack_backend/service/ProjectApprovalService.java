package com.edutrack.edutrack_backend.service;

import com.edutrack.edutrack_backend.entity.Project;
import com.edutrack.edutrack_backend.entity.ProjectApproval;
import com.edutrack.edutrack_backend.entity.User;
import com.edutrack.edutrack_backend.repository.ProjectApprovalRepository;
import com.edutrack.edutrack_backend.repository.ProjectRepository;
import com.edutrack.edutrack_backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ProjectApprovalService {
    @Autowired
    ProjectApprovalRepository repo;
    @Autowired
    UserRepository userRepository;
    @Autowired
    ProjectRepository projectRepository;

    public List<ProjectApproval> getApprovalsForProject(Long projectId) {
        return repo.findByProject_ProjectId(projectId);
    }

    public List<ProjectApproval> getApprovalsByUser(Long userId) {
        return repo.findByApprover_Id(userId);
    }

    public ProjectApproval createApproval(Long approverId, Long projectId, String decision, String comments) {
        User approver = userRepository.findById(approverId)
                .orElseThrow(() -> new RuntimeException("Approver not found"));

        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new RuntimeException("Project not found"));

        ProjectApproval approval = new ProjectApproval();
        approval.setApprover(approver);
        approval.setProject(project);
        approval.setApprovalStatus(decision);   // "APPROVED" / "REJECTED" / "PENDING"
        approval.setComments(comments);
        approval.setApprovalDate(LocalDateTime.now());

        // ✅ Determine next stage
        String role = approver.getRole().getRoleName().toUpperCase();
        String nextStage;

        if (decision.equalsIgnoreCase("REJECTED")) {
            nextStage = "RESUBMISSION"; // 🚨 stops workflow
            project.setStatus("REJECTED");
        } else {
            switch (role) {
                case "PROJECT_IN_CHARGE" -> {
                    project.setProjectIncharge(approver);
                    project.setStatus("APPROVED_BY_INCHARGE");
                    nextStage = "GUIDE_REVIEW";
                }
                case "INTERNAL_GUIDE" -> {
                    project.setGuide(approver);
                    project.setStatus("APPROVED_BY_GUIDE");
                    nextStage = "HOD_REVIEW";
                }
                case "HOD" -> {
                    project.setHod(approver);
                    project.setStatus("FINAL_APPROVED");
                    nextStage = "COMPLETED"; // ✅ Final stage
                }
                default -> nextStage = "PENDING";
            }
        }

        approval.setNextStage(nextStage);

        // Save project update
        projectRepository.save(project);

        // Save approval entry
        return repo.save(approval);
    }

}

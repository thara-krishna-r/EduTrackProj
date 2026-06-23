package com.edutrack.edutrack_backend.controller;

import com.edutrack.edutrack_backend.dto.ApprovalRequestDto;
import com.edutrack.edutrack_backend.dto.ApprovalResponseDto;
import com.edutrack.edutrack_backend.dto.ApprovalWithProjectResponseDto;
import com.edutrack.edutrack_backend.entity.Project;
import com.edutrack.edutrack_backend.entity.ProjectApproval;
import com.edutrack.edutrack_backend.entity.User;
import com.edutrack.edutrack_backend.repository.ProjectApprovalRepository;
import com.edutrack.edutrack_backend.repository.ProjectRepository;
import com.edutrack.edutrack_backend.repository.UserRepository;
import com.edutrack.edutrack_backend.service.ProjectApprovalService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/approvals")
@CrossOrigin(origins = "http://localhost:5173")
public class ProjectApprovalController {
    @Autowired
    ProjectApprovalRepository approvalRepository;
    @Autowired
    ProjectRepository projectRepository;
    @Autowired
    UserRepository userRepository;
    @Autowired
    ProjectApprovalService approvalService;
    // 🔹 Get all approvals for a project


    // ✅ Get approvals by project
    @GetMapping("/project/{projectId}")
    public ResponseEntity<List<ApprovalResponseDto>> getApprovalsByProject(@PathVariable Long projectId) {
        List<ProjectApproval> approvals = approvalService.getApprovalsForProject(projectId);

        List<ApprovalResponseDto> response = approvals.stream().map(a ->
                new ApprovalResponseDto(
                        a.getApprovalId(),
                        a.getApprovalStatus(),
                        a.getComments(),
                        a.getApprovalDate(),
                        a.getNextStage(),
                        a.getApprover().getId(),
                        a.getApprover().getFirstname() + " " + a.getApprover().getLastname()
                )
        ).toList();

        return ResponseEntity.ok(response);
    }

    // ✅ Get approvals by user
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<ApprovalResponseDto>> getApprovalsByUser(@PathVariable Long userId) {
        List<ProjectApproval> approvals = approvalService.getApprovalsByUser(userId);

        List<ApprovalResponseDto> response = approvals.stream().map(a ->
                new ApprovalResponseDto(
                        a.getApprovalId(),
                        a.getApprovalStatus(),
                        a.getComments(),
                        a.getApprovalDate(),
                        a.getNextStage(),
                        a.getApprover().getId(),
                        a.getApprover().getFirstname() + " " + a.getApprover().getLastname()
                )
        ).toList();

        return ResponseEntity.ok(response);
    }

    // ✅ Create new approval
    @PostMapping
    public ResponseEntity<ApprovalWithProjectResponseDto> createApproval(@RequestBody ApprovalRequestDto request) {
        ProjectApproval approval = approvalService.createApproval(
                request.getApproverId(),
                request.getProjectId(),
                request.getDecision(),
                request.getComments()
        );

        Project project = approval.getProject();

        ApprovalWithProjectResponseDto response = new ApprovalWithProjectResponseDto(
                approval.getApprovalId(),
                approval.getApprovalStatus(),
                approval.getComments(),
                approval.getApprovalDate(),
                approval.getNextStage(),
                approval.getApprover().getId(),
                approval.getApprover().getFirstname() + " " + approval.getApprover().getLastname(),
                project.getProjectId(),
                project.getProjectTitle(),
                project.getStatus()
        );

        return ResponseEntity.ok(response);
    }
}


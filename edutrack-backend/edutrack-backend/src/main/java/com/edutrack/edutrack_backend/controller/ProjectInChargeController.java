package com.edutrack.edutrack_backend.controller;

import com.edutrack.edutrack_backend.dto.QueryResponseDto;
import com.edutrack.edutrack_backend.entity.Feedback;
import com.edutrack.edutrack_backend.entity.Project;
import com.edutrack.edutrack_backend.entity.User;
import com.edutrack.edutrack_backend.exceptions.ResourceNotFoundException;
import com.edutrack.edutrack_backend.repository.FeedbackRepository;
import com.edutrack.edutrack_backend.service.ProjectInChargeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/project-in-chargeDashboard")
@CrossOrigin(origins = "http://localhost:5173")
public class ProjectInChargeController {
    @Autowired
     ProjectInChargeService projectInChargeService;
    @Autowired
    FeedbackRepository feedbackRepository;

    // Get all guides
    @GetMapping("/guides")
    public List<User> getAllGuides() {
        return projectInChargeService.getAllGuides();
    }

    // Assign a specific guide
    @PutMapping("/{projectId}/assign-guide/{guideId}")
    public ResponseEntity<String> assignGuide(
            @PathVariable Long projectId,
            @PathVariable Long guideId) {
        projectInChargeService.assignGuide(projectId, guideId);
        return ResponseEntity.ok("Guide assigned successfully!");
    }

    // Auto-assign guide (minimum load)
    @PutMapping("/{projectId}/assign-guide/auto")
    public ResponseEntity<String> autoAssignGuide(@PathVariable Long projectId) {
        projectInChargeService.autoAssignGuide(projectId);
        return ResponseEntity.ok("Guide auto-assigned successfully!");
    }

    @GetMapping
    public List<Project> getProjects(@RequestParam(required = false) String status) {
        return projectInChargeService.getProjectsByStatus(status);
    }

    // Get all HODs
    @GetMapping("/hods")
    public List<User> getAllHODs() {
        return projectInChargeService.getAllHODs();
    }

    // Assign HOD
    @PutMapping("/{projectId}/assign-hod/{hodId}")
    public ResponseEntity<String> assignHOD(
            @PathVariable Long projectId,
            @PathVariable Long hodId) {
        projectInChargeService.assignHOD(projectId, hodId);
        return ResponseEntity.ok("HOD assigned successfully!");
    }

    @PostMapping("/queries/{queryId}/reply")
    public ResponseEntity<Feedback> replyToQuery(
            @PathVariable Long queryId,
            @RequestParam Long facultyId,
            @RequestParam String replyText) throws ResourceNotFoundException {

        Feedback reply = projectInChargeService.replyToQuery(queryId, facultyId, replyText);
        return ResponseEntity.ok(reply);
    }
    @GetMapping("/queries")
    public List<QueryResponseDto> getAllQueries() {
        return feedbackRepository.findAll().stream()
                .filter(f -> f.getParentQuery() == null) // Only top-level queries
                .map(QueryResponseDto::new)              // Convert entity → DTO
                .toList();
    }
    
    @GetMapping("/hod/{hodId}")
    public List<Project> getProjectsByHod(
            @PathVariable Long hodId) {

        return projectInChargeService.getProjectsByHod(hodId);
    }

}




package com.edutrack.edutrack_backend.controller;

import com.edutrack.edutrack_backend.entity.Project;
import com.edutrack.edutrack_backend.repository.ProjectRepository;
import com.edutrack.edutrack_backend.service.HODService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/hod")
@CrossOrigin(origins = "http://localhost:5173")
public class HODController {

    @Autowired
    private ProjectRepository projectRepository;
    
    @Autowired
    private HODService hodService;

    @GetMapping("/projects/pending/{hodId}")
    public List<Project> getPendingProjects(
            @PathVariable Long hodId) {

        return projectRepository
                .findByHod_Id(hodId)
                .stream()
                .filter(p -> "PENDING".equals(p.getStatus()))
                .toList();
    }
   

    // approve project
    @PutMapping("/projects/{id}/approve")
    public Project approveProject(
            @PathVariable Long id) {

        return hodService.approveProject(id);
    }

    // reject project
    @PutMapping("/projects/{id}/reject")
    public Project rejectProject(
            @PathVariable Long id,
            @RequestParam String comments) {

        return hodService.rejectProject(
                id,
                comments
        );
    }
    
    @PutMapping("/projects/{id}/request-modification")
    public Project requestModification(
            @PathVariable Long id,
            @RequestParam String comments) {

        return hodService.requestModification(id, comments);
    }
    

    // count pending projects
    @GetMapping("/projects/count/pending")
    public long getPendingCount() {
        return projectRepository.countByStatus("PENDING");
    }

    // count active (approved) projects
    @GetMapping("/projects/count/active")
    public long getActiveCount() {
        return projectRepository.countByStatus("APPROVED");
    }
    // fetch approved projects
    @GetMapping("/projects/active")
    public List<Project> getActiveProjects() {
        return projectRepository.findByStatus("APPROVED");
    }
    // fetch rejected projects
    @GetMapping("/projects/rejected")
    public List<Project> getRejectedProjects() {
        return projectRepository.findByStatus("REJECTED");
    }
    
    @GetMapping("/projects/reviewed")
    public List<Project> getReviewedProjects() {

        return projectRepository.findAll()
                .stream()
                .filter(p ->
                    "APPROVED".equals(p.getStatus()) ||
                    "REJECTED".equals(p.getStatus()) ||
                    "MODIFICATION_REQUIRED".equals(p.getStatus())
                )
                .toList();
    }

    // count rejected projects
    @GetMapping("/projects/count/rejected")
    public long getRejectedCount() {
        return projectRepository.countByStatus("REJECTED");
    }
    
    @GetMapping("/projects/{id}")
    public Project getProjectById(
            @PathVariable Long id) {

        return projectRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Project not found"));
    }

}
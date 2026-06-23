package com.edutrack.edutrack_backend.controller;

import com.edutrack.edutrack_backend.entity.Project;
import com.edutrack.edutrack_backend.service.ProjectService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/projects")
@CrossOrigin(origins = "http://localhost:5173")
public class ProjectController {

    @Autowired
    private ProjectService projectService;

    // ✅ Fetch all pending projects
    @GetMapping("/pending")
    public ResponseEntity<List<Project>> getAllPendingProjects() {
        return ResponseEntity.ok(projectService.findByStatus("PENDING"));
    }

    // (You can later add approve/reject, assign guide, etc. here too)
}
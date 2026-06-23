package com.edutrack.edutrack_backend.controller;

import com.edutrack.edutrack_backend.dto.*;
import com.edutrack.edutrack_backend.entity.Task;
import com.edutrack.edutrack_backend.service.InternalGuideServiceImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/internal-guide")
@CrossOrigin(origins = "http://localhost:5173")
public class InternalGuideController {

    @Autowired
    private InternalGuideServiceImpl internalGuideService;
    @GetMapping("/projects/{guideId}")
    public ResponseEntity<List<ProjectResponse>> getProjectsAssigned(@PathVariable Long guideId)
    {
        return ResponseEntity.ok(internalGuideService.getAssignedProjects(guideId));
    }
    @GetMapping("/projects/{guideId}/pending-feedback")
    public ResponseEntity<List<ProjectResponse>> getPendingFeedback(@PathVariable Long guideId)
    {
        return ResponseEntity.ok(internalGuideService.getPendingFeedback(guideId)); }
    @PutMapping("/projects/{projectId}/approve-report")
    public ResponseEntity<ProjectResponse> approveReport(@PathVariable Long projectId) {
        return ResponseEntity.ok(internalGuideService.approveReport(projectId));
    }

    @PostMapping("/projects/{projectId}/feedback")
    public ResponseEntity<ProjectResponse> addFeedback(@PathVariable Long projectId, @RequestBody FeedbackDTO feedback)
    {
        return ResponseEntity.ok(internalGuideService.addFeedback(projectId, feedback.getComments()));
    }
    @GetMapping("/projects/{projectId}/tasks")
    public ResponseEntity<List<TaskDto>> getTasks(@PathVariable Long projectId) {
        return ResponseEntity.ok(internalGuideService.getTasksForProject(projectId));
    }

    @PostMapping("/projects/{projectId}/tasks")
    public ResponseEntity<TaskDto> assignTask(@PathVariable Long projectId, @RequestBody TaskCreateDto dto) {
        Task savedTask = internalGuideService.assignTask(projectId, dto);
        return ResponseEntity.ok(new TaskDto(savedTask));
    }



    @PutMapping("/tasks/{taskId}/status")
    public ResponseEntity<TaskDto> updateTaskStatus(
            @PathVariable Long taskId,
            @RequestParam String status) {
        Task updatedTask = internalGuideService.updateTaskStatus(taskId, status);
        return ResponseEntity.ok(new TaskDto(updatedTask));
    }


    @GetMapping("/projects/{projectId}/progress")
    public ResponseEntity<ProgressResponseDto> getProjectProgress(@PathVariable Long projectId) {
        return ResponseEntity.ok(internalGuideService.getProjectProgress(projectId));
    }


    // InternalGuideController.java
    @PutMapping("/projects/{projectId}/comments")
    public ResponseEntity<ProjectResponse> updateComments(
            @PathVariable Long projectId,
            @RequestBody Map<String, String> payload) {

        String comments = payload.get("comments");
        if (comments == null) {
            return ResponseEntity.badRequest().build();
        }
        return ResponseEntity.ok(internalGuideService.updateComments(projectId, comments));
    }

    @GetMapping("/projects/{projectId}/comments")
    public ResponseEntity<String> getComments(@PathVariable Long projectId) {
        return ResponseEntity.ok(internalGuideService.getComments(projectId));
    }
// Collaboration API

    @GetMapping("/projects/{projectId}/collaboration")
    public ResponseEntity<List<CollaborationDTO>> getCollaboration(@PathVariable Long projectId) {
        return ResponseEntity.ok(internalGuideService.getCollaborationMessages(projectId));
    }

    @PostMapping("/projects/{projectId}/collaboration")
    public ResponseEntity<CollaborationDTO> addCollaborationMessage(
            @PathVariable Long projectId,
            @RequestBody Map<String, String> payload) {

        String feedbackText = payload.get("feedbackText");
        Long userId = Long.valueOf(payload.get("userId"));
        String role = payload.get("role"); // "FACULTY" or "STUDENT"

        return ResponseEntity.ok(internalGuideService.addCollaborationMessage(projectId, userId, role, feedbackText));
    }

    @GetMapping("/projects/details/{projectId}")
    public ResponseEntity<ProjectResponse> getProjectById(@PathVariable Long projectId) {
        return ResponseEntity.ok(internalGuideService.getProjectById(projectId));
    }



}


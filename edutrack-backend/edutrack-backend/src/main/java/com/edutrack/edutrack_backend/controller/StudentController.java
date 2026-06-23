package com.edutrack.edutrack_backend.controller;

import com.edutrack.edutrack_backend.dto.QueryRequestDto;
import com.edutrack.edutrack_backend.dto.QueryResponseDto;
import com.edutrack.edutrack_backend.dto.TaskDto;
import com.edutrack.edutrack_backend.entity.*;
import com.edutrack.edutrack_backend.exceptions.ResourceNotFoundException;
import com.edutrack.edutrack_backend.repository.NotificationRepository;
import com.edutrack.edutrack_backend.service.StudentService;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/studentDashboard")
@CrossOrigin(origins = "http://localhost:5173")
public class StudentController {

    @Autowired
    private StudentService studentService;
    
    

    private final ObjectMapper objectMapper = new ObjectMapper();

    // ------------------ Submit Project ------------------
    @PostMapping("/submit-project/{studentId}")
    public ResponseEntity<Project> submitProject(
            @PathVariable Long studentId,
            @RequestParam("projectTitle") String projectTitle,
            @RequestParam("description") String description,
            @RequestParam("categoryName") String categoryName,
            @RequestParam("categoryDes") String categoryDescription,
            @RequestParam(value = "file", required = false) MultipartFile file,
            @RequestParam("tagIds") String tagIdsJson,
            @RequestParam("isTeamProject") boolean isTeamProject,
            @RequestParam(value = "teamMembers", required = false) String teamMembersJson
    ) throws IOException {

        List<Long> tagIds = objectMapper.readValue(tagIdsJson, new TypeReference<List<Long>>() {});
        List<String> teamMembers = null;
        if (isTeamProject && teamMembersJson != null && !teamMembersJson.isEmpty()) {
            teamMembers = objectMapper.readValue(teamMembersJson, new TypeReference<List<String>>() {});
        }

        Project project = studentService.submitProject(
                studentId, projectTitle, description,
                categoryName, categoryDescription, file,
                tagIds, isTeamProject, teamMembers
        );

        return ResponseEntity.ok(project);
    }

    // ------------------ Update Project ------------------
    @PutMapping("/update-project/{studentId}/{projectId}")
    public ResponseEntity<Project> updateProject(
            @PathVariable Long studentId,
            @PathVariable Long projectId,
            @RequestParam("projectTitle") String projectTitle,
            @RequestParam("description") String description,
            @RequestParam(value = "file", required = false) MultipartFile file
    ) throws IOException, ResourceNotFoundException {

        Project updatedProject = studentService.updateProject(studentId, projectId, projectTitle, description, file);
        return ResponseEntity.ok(updatedProject);
    }

    // ------------------ Get Projects ------------------
    @GetMapping("/projects/{studentId}")
    public List<Project> getProjects(@PathVariable Long studentId) {
        return studentService.getProjectsByStudent(studentId);
    }

    @GetMapping("/projects/{studentId}/{projectId}")
    public ResponseEntity<Project> getProjectById(@PathVariable Long studentId, @PathVariable Long projectId)
            throws ResourceNotFoundException {

        Project project = studentService.getProjectById(studentId, projectId);
        return ResponseEntity.ok(project);
    }

    // ------------------ Feedback ------------------
    @GetMapping("/projects/{studentId}/{projectId}/feedback")
    public ResponseEntity<List<Feedback>> getFeedback(@PathVariable Long studentId, @PathVariable Long projectId) {
        List<Feedback> feedbackList = studentService.getFeedback(studentId, projectId);
        return ResponseEntity.ok(feedbackList);
    }

    

    // ------------------ Queries ------------------
    @GetMapping("/queries/{projectId}")
    public ResponseEntity<List<QueryResponseDto>> getQueries(@PathVariable Long projectId) throws ResourceNotFoundException {
        List<Feedback> queries = studentService.getQueries(projectId);
        List<QueryResponseDto> dtos = queries.stream().map(QueryResponseDto::new).toList();
        return ResponseEntity.ok(dtos);
    }

    @PostMapping("/raise-query")
    public ResponseEntity<Feedback> raiseQuery(@RequestBody QueryRequestDto queryRequestDto) throws ResourceNotFoundException {
        Feedback savedQuery = studentService.raiseQuery(queryRequestDto);
        return ResponseEntity.ok(savedQuery);
    }
    
    @GetMapping("/tasks/{studentId}")
    public ResponseEntity<List<TaskDto>>
    getMyTasks(
            @PathVariable Long studentId) {

        return ResponseEntity.ok(
                studentService
                .getTasksByStudent(studentId)
        );
    }
    
    @PutMapping("/tasks/{taskId}/status")
    public ResponseEntity<TaskDto> updateTaskStatus(
            @PathVariable Long taskId,
            @RequestParam String status) {

        Task task =
                studentService.updateTaskStatus(
                        taskId,
                        status
                );

        return ResponseEntity.ok(
                new TaskDto(task)
        );
    }
 
}

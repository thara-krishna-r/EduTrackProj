package com.edutrack.edutrack_backend.controller;
import com.edutrack.edutrack_backend.entity.Project;
import com.edutrack.edutrack_backend.entity.Report;
import com.edutrack.edutrack_backend.entity.User;
import com.edutrack.edutrack_backend.repository.ProjectRepository;
import com.edutrack.edutrack_backend.repository.UserRepository;
import com.edutrack.edutrack_backend.service.ReportService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/reports")
@CrossOrigin(origins = "http://localhost:5173")
public class ReportController {

    @Autowired
    private ReportService reportService;

    @Autowired
    private ProjectRepository projectRepository;

    @Autowired
    private UserRepository userRepository;

    // ✅ Create a new report
    @PostMapping("/create")
    public ResponseEntity<Report> createReport(
            @RequestBody Report report) {

        System.out.println("Project ID = "
                + report.getProject().getProjectId());

        System.out.println("User ID = "
                + report.getGeneratedBy().getId());

        Project project =
                projectRepository.findById(
                        report.getProject().getProjectId()
                ).orElseThrow();

        User user =
                userRepository.findById(
                        report.getGeneratedBy().getId()
                ).orElseThrow();

        report.setProject(project);
        report.setGeneratedBy(user);

        return ResponseEntity.ok(
                reportService.createReport(report)
        );
    }

    // ✅ Get reports by project
    @GetMapping("/project/{projectId}")
    public ResponseEntity<List<Report>> getReportsByProject(@PathVariable Long projectId) {
        Project project = projectRepository.findById(projectId).orElse(null);
        if (project == null) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(reportService.getReportsByProject(project));
    }

    // ✅ Get reports by user
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Report>> getReportsByUser(@PathVariable Long userId) {
        User user = userRepository.findById(userId).orElse(null);
        if (user == null) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(reportService.getReportsByUser(user));
    }

    // ✅ Get report by ID
    @GetMapping("/{reportId}")
    public ResponseEntity<Report> getReportById(@PathVariable Long reportId) {
        Report report = reportService.getReportById(reportId);
        if (report == null) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(report);
    }

    // ✅ Delete report
    @DeleteMapping("/{reportId}")
    public ResponseEntity<String> deleteReport(@PathVariable Long reportId) {
        reportService.deleteReport(reportId);
        return ResponseEntity.ok("Report deleted successfully");
    }
    
    @GetMapping("/all")
    public ResponseEntity<List<Report>> getAllReports() {
        return ResponseEntity.ok(reportService.getAllReports());
    }
    
    
}

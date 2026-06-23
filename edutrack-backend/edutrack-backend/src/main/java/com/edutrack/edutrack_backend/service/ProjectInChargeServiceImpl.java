package com.edutrack.edutrack_backend.service;

import com.edutrack.edutrack_backend.entity.Feedback;
import com.edutrack.edutrack_backend.entity.Project;
import com.edutrack.edutrack_backend.entity.User;
import com.edutrack.edutrack_backend.exceptions.ResourceNotFoundException;
import com.edutrack.edutrack_backend.repository.FeedbackRepository;
import com.edutrack.edutrack_backend.repository.ProjectRepository;
import com.edutrack.edutrack_backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.GetMapping;

import java.time.LocalDateTime;
import java.util.Comparator;
import java.util.List;

@Service
public class ProjectInChargeServiceImpl implements ProjectInChargeService {
    @Autowired
    private ProjectRepository projectRepository;

    @Autowired
    private UserRepository userRepository;
    @Autowired
    private FeedbackRepository feedbackRepository;
    
    @Autowired
    private NotificationService notificationService;



    @Override
    public List<Project> getAllProjects() {
        System.out.println();
        return projectRepository.findAll();
    }

    @Override
    public List<User> getAllGuides() {
        return userRepository.findAll().stream()
                .filter(user -> user.getRole().getRoleName().equalsIgnoreCase("INTERNAL_GUIDE"))
                .toList();
    }

    @Override
    public void assignGuide(Long projectId, Long guideId) {

        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new RuntimeException("Project not found"));

        User guide = userRepository.findById(guideId)
                .orElseThrow(() -> new RuntimeException("Guide not found"));

        project.setGuide(guide);
        project.setStatus("GUIDE_ASSIGNED");

        projectRepository.save(project);

     // Notification to Student
     notificationService.createNotification(
             project.getStudent(),
             project,
             "Guide Assigned",
             "Guide " + guide.getFirstname()
             + " has been assigned to your project."
     );

     // Notification to Guide
     notificationService.createNotification(
             guide,
             project,
             "New Project Assigned",
             "You have been assigned as guide for project: "
             + project.getProjectTitle()
     );
    }

    @Override
    public void autoAssignGuide(Long projectId) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new RuntimeException("Project not found"));

        List<User> guides = userRepository.findAll().stream()
                .filter(user -> user.getRole().getRoleName().equalsIgnoreCase("INTERNAL_GUIDE"))
                .toList();

        if (guides.isEmpty()) {
            throw new RuntimeException("No guides available!");
        }

        // Find guide with minimum assigned projects
        User minLoadGuide = guides.stream()
                .min(Comparator.comparingLong(
                        g -> projectRepository.countByGuide_Id(g.getId())
                ))
                .orElseThrow();

        project.setGuide(minLoadGuide);
        project.setStatus("GUIDE_ASSIGNED");

        projectRepository.save(project);

        // Notification to Student
        notificationService.createNotification(
                project.getStudent(),
                project,
                "Guide Assigned",
                "Guide " + minLoadGuide.getFirstname()
                + " has been automatically assigned to your project."
        );

        // Notification to Guide
        notificationService.createNotification(
                minLoadGuide,
                project,
                "New Project Assigned",
                "You have been assigned as guide for project: "
                + project.getProjectTitle()
        );

        
    }
    @Override
    public List<Project> getProjectsByStatus(String status) {
        if (status == null || status.isEmpty()) {
            return projectRepository.findAll();
        }
        return projectRepository.findByStatus(status);
    }

    @Override
    public List<User> getAllHODs() {
        return userRepository.findAll().stream()
                .filter(user -> user.getRole().getRoleName().equalsIgnoreCase("HOD"))
                .toList();
    }

    @Override
    public void assignHOD(Long projectId, Long hodId) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new RuntimeException("Project not found"));

        User hod = userRepository.findById(hodId)
                .orElseThrow(() -> new RuntimeException("HOD not found"));

        project.setHod(hod);
        project.setStatus("UNDER_HOD_REVIEW");

        projectRepository.save(project);
        
     // Notification to Student
        notificationService.createNotification(
                project.getStudent(),
                project,
                "HOD Assigned",
                "HOD " + hod.getFirstname()
                + " has been assigned to review your project."
        );
        
     // Notification to HOD
        notificationService.createNotification(
                hod,
                project,
                "Project Review",
                "Project '" + project.getProjectTitle()
                + "' has been assigned to you for review."
        );
    }

    @Override
    public List<Feedback> getStudentQueries() {
        // Return only root queries (student queries without parent)
        return feedbackRepository.findAll().stream()
                .filter(f -> f.getParentQuery() == null && f.getStudent() != null)
                .toList();
    }

    @Override
    public Feedback replyToQuery(
            Long queryId,
            Long facultyId,
            String replyText)
            throws ResourceNotFoundException {

        Feedback parentQuery = feedbackRepository.findById(queryId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Query not found"));

        User faculty = userRepository.findById(facultyId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Faculty not found"));

        Feedback reply = new Feedback();

        reply.setParentQuery(parentQuery);
        reply.setProject(parentQuery.getProject());
        reply.setFaculty(faculty);
        reply.setFeedbackText(replyText);
        reply.setCreatedAt(LocalDateTime.now());

        Feedback savedReply = feedbackRepository.save(reply);

        notificationService.createNotification(
                parentQuery.getStudent(),
                parentQuery.getProject(),
                "Query Reply",
                "A faculty member replied to your query on project: "
                        + parentQuery.getProject().getProjectTitle()
        );

        return savedReply;
    }
    
    @Override
    public List<Project> getProjectsByHod(Long hodId) {
        return projectRepository.findByHod_Id(hodId);
    }

}
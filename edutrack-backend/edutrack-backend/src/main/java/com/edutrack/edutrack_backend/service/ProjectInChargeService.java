package com.edutrack.edutrack_backend.service;

import com.edutrack.edutrack_backend.entity.Feedback;
import com.edutrack.edutrack_backend.entity.Project;
import com.edutrack.edutrack_backend.entity.User;
import com.edutrack.edutrack_backend.exceptions.ResourceNotFoundException;

import java.util.List;

public interface ProjectInChargeService {
    List<Project> getAllProjects();
    List<User> getAllGuides();
    void assignGuide(Long projectId, Long guideId);
    void autoAssignGuide(Long projectId);
    List<Project> getProjectsByStatus(String status);
    List<User> getAllHODs();
    void assignHOD(Long projectId, Long hodId);
    List<Feedback> getStudentQueries();
    List<Project> getProjectsByHod(Long hodId);


    Feedback replyToQuery(Long queryId, Long facultyId, String replyText) throws ResourceNotFoundException;
}

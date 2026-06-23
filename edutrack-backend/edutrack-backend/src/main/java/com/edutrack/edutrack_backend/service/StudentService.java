package com.edutrack.edutrack_backend.service;

import com.edutrack.edutrack_backend.dto.QueryRequestDto;
import com.edutrack.edutrack_backend.dto.TaskDto;
import com.edutrack.edutrack_backend.entity.*;
import com.edutrack.edutrack_backend.exceptions.ResourceNotFoundException;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

public interface StudentService {

    Project submitProject(Long studentId, String title, String desc,
                          String categoryName, String categoryDescription,
                          MultipartFile file, List<Long> tagIds,
                          boolean isTeamProject, List<String> teamMembers) throws IOException;

    List<Project> getProjectsByStudent(Long studentId);

    Project getProjectById(Long studentId, Long projectId) throws ResourceNotFoundException;

    Project updateProject(Long studentId, Long projectId, String title, String desc,
                          MultipartFile file) throws IOException, ResourceNotFoundException;

    List<Feedback> getFeedback(Long studentId, Long projectId);

    Feedback raiseQuery(QueryRequestDto dto) throws ResourceNotFoundException;

    List<Feedback> getQueries(Long projectId) throws ResourceNotFoundException;

    List<Notification> getNotifications(Long studentId);

    Notification markNotificationAsRead(Long notificationId, Long studentId);
    
    List<TaskDto> getTasksByStudent(Long studentId);
    
    Task updateTaskStatus(Long taskId,String status);
            
            
    
}

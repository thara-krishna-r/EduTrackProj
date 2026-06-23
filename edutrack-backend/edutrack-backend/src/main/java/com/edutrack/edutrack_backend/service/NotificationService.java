package com.edutrack.edutrack_backend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.edutrack.edutrack_backend.entity.Notification;
import com.edutrack.edutrack_backend.entity.Project;
import com.edutrack.edutrack_backend.entity.User;
import com.edutrack.edutrack_backend.repository.NotificationRepository;

@Service
public class NotificationService {
    
    @Autowired
    private NotificationRepository notificationRepository;

    public void createNotification(
            User student,
            Project project,
            String type,
            String message) {

        Notification notification = new Notification();

        notification.setUser(student);
        notification.setProject(project);
        notification.setType(type);
        notification.setMessage(message);
        notification.setRead(false);

        notificationRepository.save(notification);
    }
}

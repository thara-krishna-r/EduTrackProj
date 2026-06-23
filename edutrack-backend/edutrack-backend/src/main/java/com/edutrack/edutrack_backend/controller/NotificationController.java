package com.edutrack.edutrack_backend.controller;

import com.edutrack.edutrack_backend.entity.Notification;
import com.edutrack.edutrack_backend.repository.NotificationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/studentDashboard/notifications")
@CrossOrigin(origins = "http://localhost:5173")
public class NotificationController {

    @Autowired
    private NotificationRepository notificationRepository;

    // Get all notifications of a user
    @GetMapping("/{userId}")
    public List<Notification> getNotifications(
            @PathVariable Long userId) {

        return notificationRepository
                .findByUser_Id(userId);
    }

    // Get unread notification count
    @GetMapping("/unread-count/{userId}")
    public long getUnreadCount(
            @PathVariable Long userId) {

        return notificationRepository
                .findByUser_IdAndIsReadFalse(userId)
                .size();
    }

    // Mark notification as read
    @PostMapping("/mark-read/{userId}/{notificationId}")
    public Notification markAsRead(
            @PathVariable Long userId,
            @PathVariable Long notificationId) {

        Notification notification =
                notificationRepository.findById(notificationId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Notification not found"));

        if (!notification.getUser()
                .getId()
                .equals(userId)) {

            throw new RuntimeException(
                    "Unauthorized");
        }

        notification.setRead(true);

        return notificationRepository
                .save(notification);
    }
}
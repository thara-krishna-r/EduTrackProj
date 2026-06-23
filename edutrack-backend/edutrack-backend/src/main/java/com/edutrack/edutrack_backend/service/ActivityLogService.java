package com.edutrack.edutrack_backend.service;

import com.edutrack.edutrack_backend.entity.ActivityLog;
import com.edutrack.edutrack_backend.entity.User;
import com.edutrack.edutrack_backend.repository.ActivityLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class ActivityLogService {

    @Autowired
    private ActivityLogRepository activityLogRepository;

    public void logAction(User user, String actionType, Long targetId,
                          String actionDescription, String ipAddress) {
        ActivityLog log = new ActivityLog(user, actionType, targetId, actionDescription,
                LocalDateTime.now(), ipAddress);
        activityLogRepository.save(log);
    }
}
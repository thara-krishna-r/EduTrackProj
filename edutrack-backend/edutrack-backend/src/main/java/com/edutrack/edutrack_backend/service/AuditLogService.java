package com.edutrack.edutrack_backend.service;

import com.edutrack.edutrack_backend.entity.AuditLog;
import com.edutrack.edutrack_backend.entity.User;
import com.edutrack.edutrack_backend.repository.AuditLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class AuditLogService {

    @Autowired
    private AuditLogRepository auditLogRepository;

    // Simple helper to log audit events
    public void logChange(User user, String actionType, String tableName, Long recordId,
                          String oldValue, String newValue) {
        AuditLog auditLog = new AuditLog(
                user,
                actionType,   // e.g., CREATE, UPDATE, DELETE
                tableName,    // e.g., "project", "user"
                recordId,
                oldValue != null ? oldValue : "",
                newValue != null ? newValue : "",
                LocalDateTime.now()
        );
        auditLogRepository.save(auditLog);
    }
}
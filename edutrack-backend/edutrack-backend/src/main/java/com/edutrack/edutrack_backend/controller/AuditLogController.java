package com.edutrack.edutrack_backend.controller;

import com.edutrack.edutrack_backend.entity.AuditLog;
import com.edutrack.edutrack_backend.repository.AuditLogRepository;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
@RestController
@RequestMapping("/audit")
@CrossOrigin(origins = "http://localhost:5173")
public class AuditLogController {

    @Autowired
    private AuditLogRepository auditLogRepository;

    @GetMapping("/all")
    public List<AuditLog> getAllAuditLogs() {
        return auditLogRepository.findAll();
    }
}

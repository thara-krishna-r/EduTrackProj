package com.edutrack.edutrack_backend.controller;

import com.edutrack.edutrack_backend.entity.ActivityLog;
import com.edutrack.edutrack_backend.repository.ActivityLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/activity")
@CrossOrigin(origins = "http://localhost:5173")
public class ActivityLogController {

    @Autowired
    private ActivityLogRepository activityLogRepository;

    @GetMapping("/user/{userId}")
    public List<ActivityLog> getUserActivities(@PathVariable Long userId) {
        return activityLogRepository.findByUser_IdOrderByTimeStampDesc(userId);
    }
    @GetMapping("/all")
    public List<ActivityLog> getAllActivities() {
        return activityLogRepository.findAll();
    }
}

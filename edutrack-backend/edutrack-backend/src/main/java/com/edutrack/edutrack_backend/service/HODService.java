package com.edutrack.edutrack_backend.service;

import com.edutrack.edutrack_backend.entity.Project;

import java.util.List;

public interface HODService {

    List<Project> getPendingProjects();

    Project approveProject(Long id);

    Project rejectProject(Long id, String comments);

    Project requestModification(Long id, String comments);

    long getPendingCount();

    long getActiveCount();

    List<Project> getActiveProjects();

    long getRejectedCount();

    List<Project> getRejectedProjects();
}

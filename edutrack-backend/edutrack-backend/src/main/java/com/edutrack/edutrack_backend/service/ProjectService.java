package com.edutrack.edutrack_backend.service;

import com.edutrack.edutrack_backend.entity.Project;

import java.util.List;

public interface ProjectService {

    List<Project> findByStatus(String status);
    List<Project> getProjectsByHod(Long hodId);
}

package com.edutrack.edutrack_backend.service;

import com.edutrack.edutrack_backend.entity.Project;
import com.edutrack.edutrack_backend.entity.ProjectCategory;
import com.edutrack.edutrack_backend.repository.ProjectCategoryRepository;
import com.edutrack.edutrack_backend.repository.ProjectRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProjectServiceImpl implements ProjectService {

    @Autowired
    private ProjectRepository projectRepository;
    
    @Autowired
    private ProjectCategoryRepository repository;

    @Override
    public List<Project> findByStatus(String status) {
        return projectRepository.findByStatus(status);
    }
    
    public List<ProjectCategory> getAllCategories() {
        return repository.findAll();
    }
    
    @Override
    public List<Project> getProjectsByHod(Long hodId) {
        return projectRepository.findByHod_Id(hodId);
    }
}

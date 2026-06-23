package com.edutrack.edutrack_backend.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.edutrack.edutrack_backend.entity.ProjectCategory;
import com.edutrack.edutrack_backend.repository.ProjectCategoryRepository;

@Service
public class ProjectCategoryService {

    @Autowired
    private ProjectCategoryRepository repository;

    public List<ProjectCategory> getAllCategories() {
        return repository.findAll();
    }
}

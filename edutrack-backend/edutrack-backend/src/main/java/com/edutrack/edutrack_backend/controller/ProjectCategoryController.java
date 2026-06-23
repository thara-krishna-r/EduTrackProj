package com.edutrack.edutrack_backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.edutrack.edutrack_backend.entity.ProjectCategory;
import com.edutrack.edutrack_backend.repository.ProjectCategoryRepository;
import com.edutrack.edutrack_backend.service.ProjectCategoryService;

@RestController
@RequestMapping("/categories")
@CrossOrigin(origins = "http://localhost:5173")
public class ProjectCategoryController {

    @Autowired
    private ProjectCategoryService categoryService;
    
    @Autowired
    private ProjectCategoryRepository repository;

    @GetMapping("/all")
    public List<ProjectCategory> getAllCategories() {
        return categoryService.getAllCategories();
    }
    
    @PostMapping("/create")
    public ProjectCategory createCategory(
            @RequestBody ProjectCategory category) {

        return repository.save(category);
    }
    
    @PutMapping("/{id}")
    public ProjectCategory updateCategory(
            @PathVariable Long id,
            @RequestBody ProjectCategory category) {

        ProjectCategory existing =
                repository.findById(id)
                .orElseThrow();

        existing.setCategoryName(
                category.getCategoryName());

        existing.setCategoryDescription(
                category.getCategoryDescription());

        return repository.save(existing);
    }
    
    @DeleteMapping("/{id}")
    public void deleteCategory(
            @PathVariable Long id) {

        repository.deleteById(id);
    }
}
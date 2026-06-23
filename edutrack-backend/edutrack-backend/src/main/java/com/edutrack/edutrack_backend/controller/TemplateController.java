package com.edutrack.edutrack_backend.controller;

import com.edutrack.edutrack_backend.entity.Template;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.nio.file.Path;
import java.nio.file.Paths;
import com.edutrack.edutrack_backend.service.TemplateService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/templates")
@CrossOrigin(origins = "http://localhost:5173")
public class TemplateController {

    @Autowired
    private TemplateService templateService;

    // Upload template
    @PostMapping("/upload")
    public Template uploadTemplate(@RequestParam("userId") Long userId,
                                   @RequestParam("file") MultipartFile file,
                                   @RequestParam("name") String name,
                                   @RequestParam("description") String description) throws IOException {
        return templateService.uploadTemplate(userId, file, name, description);
    }

    // Get all templates
    @GetMapping("/all")
    public List<Template> getAllTemplates() {
        return templateService.getAllTemplates();
    }

    // Get template by id
    @GetMapping("/{id}")
    public Template getTemplateById(@PathVariable Long id) {
        return templateService.getTemplateById(id);
    }

    // Update template
    @PutMapping("/update/{id}")
    public Template updateTemplate(@RequestParam("userId") Long userId,
                                   @PathVariable Long id,
                                   @RequestParam(value = "file", required = false) MultipartFile file,
                                   @RequestParam(value = "name", required = false) String name,
                                   @RequestParam(value = "description", required = false) String description) throws IOException {
        return templateService.updateTemplate(userId, id, file, name, description);
    }

    // Delete template
    @DeleteMapping("/delete/{id}")
    public String deleteTemplate(@RequestParam("userId") Long userId, @PathVariable Long id) {
        templateService.deleteTemplate(userId, id);
        return "Template deleted successfully!";
    }
    @GetMapping("/download/{id}")
    public ResponseEntity<Resource> downloadTemplate(
            @PathVariable Long id) {

        Template template = templateService.getTemplateById(id);

        Path path = Paths.get(template.getFilePath());

        Resource resource = new FileSystemResource(path);

        return ResponseEntity.ok()
                .header(
                    HttpHeaders.CONTENT_DISPOSITION,
                    "attachment; filename=\"" + path.getFileName() + "\""
                )
                .body(resource);
    }
}

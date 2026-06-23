package com.edutrack.edutrack_backend.service;

import com.edutrack.edutrack_backend.entity.AuditLog;
import com.edutrack.edutrack_backend.entity.Template;
import com.edutrack.edutrack_backend.entity.User;
import com.edutrack.edutrack_backend.repository.AuditLogRepository;
import com.edutrack.edutrack_backend.repository.TemplateRepository;
import com.edutrack.edutrack_backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class TemplateService {

    @Autowired
    private TemplateRepository templateRepository;

    @Autowired
    private AuditLogRepository auditLogRepository;

    @Autowired
    private UserRepository userRepository;

    private final String UPLOAD_DIR = "uploads/templates/";

    // Upload new template
    public Template uploadTemplate(Long userId, MultipartFile file, String name, String description) throws IOException {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Files.createDirectories(Paths.get(UPLOAD_DIR));
        String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();
        Path filePath = Paths.get(UPLOAD_DIR + fileName);
        Files.write(filePath, file.getBytes());

        Template template = new Template();
        template.setTemplateName(name);
        template.setTemplateDescription(description);
        template.setFilePath(filePath.toString());
        template.setCreatedAt(LocalDateTime.now());
        template.setUpdatedAt(LocalDateTime.now());

        Template savedTemplate = templateRepository.save(template);

        // Audit log
        auditLogRepository.save(new AuditLog(user, "UPLOAD", "templates", savedTemplate.getTemplateId(),
                null, name, LocalDateTime.now()));

        return savedTemplate;
    }

    // Get all templates
    public List<Template> getAllTemplates() {
        return templateRepository.findAll();
    }

    // Get template by id
    public Template getTemplateById(Long id) {
        return templateRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Template not found with id: " + id));
    }

    // Update template
    public Template updateTemplate(Long userId, Long id, MultipartFile file, String name, String description) throws IOException {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        Template template = getTemplateById(id);

        String oldValue = template.getTemplateName();

        if (file != null && !file.isEmpty()) {
            Files.createDirectories(Paths.get(UPLOAD_DIR));
            String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();
            Path filePath = Paths.get(UPLOAD_DIR + fileName);
            Files.write(filePath, file.getBytes());
            template.setFilePath(filePath.toString());
        }

        if (name != null) template.setTemplateName(name);
        if (description != null) template.setTemplateDescription(description);

        template.setUpdatedAt(LocalDateTime.now());
        Template updatedTemplate = templateRepository.save(template);

        // Audit log
        auditLogRepository.save(new AuditLog(user, "UPDATE", "templates", updatedTemplate.getTemplateId(),
                oldValue, updatedTemplate.getTemplateName(), LocalDateTime.now()));

        return updatedTemplate;
    }

    // Delete template
    public void deleteTemplate(Long userId, Long id) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        Template template = getTemplateById(id);

        String oldValue = template.getTemplateName();
        templateRepository.delete(template);

        // Audit log
        auditLogRepository.save(new AuditLog(user, "DELETE", "templates", id,
                oldValue, null, LocalDateTime.now()));
    }
}

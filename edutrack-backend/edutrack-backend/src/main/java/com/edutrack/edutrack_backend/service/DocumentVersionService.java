package com.edutrack.edutrack_backend.service;

import com.edutrack.edutrack_backend.entity.AuditLog;
import com.edutrack.edutrack_backend.entity.DocumentVersion;
import com.edutrack.edutrack_backend.entity.Project;
import com.edutrack.edutrack_backend.entity.User;
import com.edutrack.edutrack_backend.repository.AuditLogRepository;
import com.edutrack.edutrack_backend.repository.DocumentVersionRepository;
import com.edutrack.edutrack_backend.repository.ProjectRepository;
import com.edutrack.edutrack_backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class DocumentVersionService {

    @Autowired
    private DocumentVersionRepository documentVersionRepository;

    @Autowired
    private ProjectRepository projectRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private AuditLogRepository auditLogRepository;

    // Add a new version
    public DocumentVersion uploadDocument(Long projectId, Long userId,
                                          String docName, String filePath, String description) {
        Project project = null;
        if (projectId != null) {
            project = projectRepository.findById(projectId)
                    .orElseThrow(() -> new RuntimeException("Project not found"));
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Determine next version number
        int nextVersion = 1;
        List<DocumentVersion> versions;
        if (project != null) {
            versions = documentVersionRepository.findByProject_ProjectIdOrderByVersionNoDesc(projectId);
        } else {
            // for profile pics or other standalone docs
            versions = documentVersionRepository.findByUploadedByAndDocNameOrderByVersionNoDesc(user, docName);
        }
        if (!versions.isEmpty()) nextVersion = versions.get(0).getVersionNo() + 1;

        DocumentVersion version = new DocumentVersion();
        version.setProject(project);
        version.setUploadedBy(user);
        version.setDocName(docName);
        version.setFilePath(filePath);
        version.setVersionNo(nextVersion);
        version.setDescription(description);

        DocumentVersion savedVersion = documentVersionRepository.save(version);

        // Audit log
        auditLogRepository.save(new AuditLog(
                user, "UPLOAD", "document_versions", savedVersion.getVersionId(),
                null, docName, LocalDateTime.now()
        ));

        return savedVersion;
    }


    // Get all versions of a project
    public List<DocumentVersion> getProjectVersions(Long projectId) {
        return documentVersionRepository.findByProject_ProjectIdOrderByVersionNoDesc(projectId);
    }
}

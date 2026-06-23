package com.edutrack.edutrack_backend.service;

import com.edutrack.edutrack_backend.entity.ExternalCollaborator;
import com.edutrack.edutrack_backend.entity.Project;
import com.edutrack.edutrack_backend.repository.ExternalCollaboratorRepository;
import com.edutrack.edutrack_backend.repository.ProjectRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ExternalCollaboratorService {

    @Autowired
    private ExternalCollaboratorRepository externalCollaboratorRepository;

    @Autowired
    private ProjectRepository projectRepository;

    // Add collaborator
    public ExternalCollaborator addCollaborator(Long projectId, ExternalCollaborator collaborator) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new RuntimeException("Project not found"));

        collaborator.setProject(project);
        collaborator.setCreatedAt(LocalDateTime.now());
        collaborator.setUpdatedAt(LocalDateTime.now());

        return externalCollaboratorRepository.save(collaborator);
    }

    // Get all collaborators for a project
    public List<ExternalCollaborator> getCollaboratorsByProject(Long projectId) {
        return externalCollaboratorRepository.findByProject_ProjectId(projectId);
    }

    // Update collaborator details
    public ExternalCollaborator updateCollaborator(Long id, ExternalCollaborator updated) {
        ExternalCollaborator existing = externalCollaboratorRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Collaborator not found"));
        existing.setName(updated.getName());
        existing.setEmail(updated.getEmail());
        existing.setOrganization(updated.getOrganization());
        existing.setRole(updated.getRole());
        existing.setComments(updated.getComments());
        existing.setUpdatedAt(LocalDateTime.now());
        return externalCollaboratorRepository.save(existing);
    }

    // Delete collaborator
    public void deleteCollaborator(Long id) {
        externalCollaboratorRepository.deleteById(id);
    }
}
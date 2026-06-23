package com.edutrack.edutrack_backend.controller;

import com.edutrack.edutrack_backend.entity.ExternalCollaborator;
import com.edutrack.edutrack_backend.service.ExternalCollaboratorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/collaborators")
@CrossOrigin(origins = "http://localhost:5173")
public class ExternalCollaboratorController {

    @Autowired
    private ExternalCollaboratorService externalCollaboratorService;

    @PostMapping("/add/{projectId}")
    public ResponseEntity<ExternalCollaborator> addCollaborator(@PathVariable Long projectId,
                                                                @RequestBody ExternalCollaborator collaborator) {
        return ResponseEntity.ok(externalCollaboratorService.addCollaborator(projectId, collaborator));
    }

    @GetMapping("/project/{projectId}")
    public ResponseEntity<List<ExternalCollaborator>> getCollaboratorsByProject(@PathVariable Long projectId) {
        return ResponseEntity.ok(externalCollaboratorService.getCollaboratorsByProject(projectId));
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<ExternalCollaborator> updateCollaborator(@PathVariable Long id,
                                                                   @RequestBody ExternalCollaborator collaborator) {
        return ResponseEntity.ok(externalCollaboratorService.updateCollaborator(id, collaborator));
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Void> deleteCollaborator(@PathVariable Long id) {
        externalCollaboratorService.deleteCollaborator(id);
        return ResponseEntity.noContent().build();
    }
}
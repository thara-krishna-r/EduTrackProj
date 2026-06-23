package com.edutrack.edutrack_backend.controller;

import com.edutrack.edutrack_backend.dto.DocumentVersionDto;
import com.edutrack.edutrack_backend.dto.GuidelineDto;
import com.edutrack.edutrack_backend.entity.DocumentVersion;
import com.edutrack.edutrack_backend.repository.DocumentVersionRepository;
import com.edutrack.edutrack_backend.service.DocumentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;

@RestController
@RequestMapping("/documents")
@CrossOrigin(origins = "http://localhost:5173")
public class DocumentController {

    @Autowired
    private DocumentService documentService;

    @Autowired
    private DocumentVersionRepository documentVersionRepository;

    //Student fetches guidelines
    @GetMapping("/guidelines")
    public ResponseEntity<List<GuidelineDto>> getGuidelines() {
        return ResponseEntity.ok(documentService.getAllGuidelines());
    }

    @GetMapping("/preview/{id}")
    public ResponseEntity<Resource> preview(@PathVariable Long id) {
        DocumentVersion doc = documentService.getById(id);

        Path path = Paths.get(doc.getFilePath());
        Resource resource = new FileSystemResource(path);

        String contentType;
        if (doc.getFilePath().endsWith(".pdf")) {
            contentType = "application/pdf";
        } else if (doc.getFilePath().endsWith(".docx")) {
            contentType = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
        } else {
            contentType = "application/octet-stream"; // fallback
        }

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"" + path.getFileName() + "\"") // 👈 inline instead of attachment
                .header(HttpHeaders.CONTENT_TYPE, contentType)
                .body(resource);
    }
    
    @GetMapping("/all")
    public ResponseEntity<List<DocumentVersionDto>> getAllDocumentVersions() {
        return ResponseEntity.ok(
                documentService.getAllDocumentVersions()
        );
    }
  
    @GetMapping("/project-file/{fileName}")
    public ResponseEntity<Resource> getProjectFile(
            @PathVariable String fileName)
            throws IOException {

        Path path = Paths.get(
                "C:/Users/unnik/Projects/uploads/"
                        + fileName);

        Resource resource =
                new FileSystemResource(path);

        String contentType =
                Files.probeContentType(path);

        if (contentType == null) {

            if (fileName.toLowerCase().endsWith(".pdf")) {
                contentType = "application/pdf";
            } else if (fileName.toLowerCase().endsWith(".docx")) {
                contentType =
                        "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
            } else {
                contentType = "application/octet-stream";
            }
        }

        return ResponseEntity.ok()
                .header(
                        HttpHeaders.CONTENT_DISPOSITION,
                        "inline; filename=\"" + fileName + "\"")
                .header(
                        HttpHeaders.CONTENT_TYPE,
                        contentType)
                .body(resource);
    }
    


}

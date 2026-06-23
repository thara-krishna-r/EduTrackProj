package com.edutrack.edutrack_backend.service;

import com.edutrack.edutrack_backend.dto.DocumentVersionDto;
import com.edutrack.edutrack_backend.dto.GuidelineDto;
import com.edutrack.edutrack_backend.entity.DocumentVersion;
import com.edutrack.edutrack_backend.entity.User;
import com.edutrack.edutrack_backend.repository.DocumentVersionRepository;
import com.edutrack.edutrack_backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;

@Service
public class DocumentService {

    @Autowired
    private DocumentVersionRepository documentVersionRepository;

    // ✅ Return DTO instead of entity
    public List<GuidelineDto> getAllGuidelines() {
        return documentVersionRepository
                .findByDocNameOrderByVersionNoDesc("Project Guidelines")
                .stream()
                .map(GuidelineDto::new)
                .toList();
    }
    public DocumentVersion getById(Long id) {
        return documentVersionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Document not found"));
    }
    public List<DocumentVersionDto> getAllDocumentVersions() {

        return documentVersionRepository.findAll()
                .stream()
                .map(DocumentVersionDto::new)
                .toList();
    }

}

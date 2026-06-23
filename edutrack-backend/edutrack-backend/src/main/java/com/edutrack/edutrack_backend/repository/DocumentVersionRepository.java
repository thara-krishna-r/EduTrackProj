package com.edutrack.edutrack_backend.repository;

import com.edutrack.edutrack_backend.entity.DocumentVersion;
import com.edutrack.edutrack_backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DocumentVersionRepository extends JpaRepository<DocumentVersion, Long> {

    // Fetch guidelines by name, sorted by version descending
    List<DocumentVersion> findByDocNameOrderByVersionNoDesc(String docName);
    List<DocumentVersion> findByProject_ProjectIdOrderByVersionNoDesc(Long projectId);

    List<DocumentVersion> findByUploadedByAndDocNameOrderByVersionNoDesc(User user, String docName);
}
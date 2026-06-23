package com.edutrack.edutrack_backend.repository;

import com.edutrack.edutrack_backend.entity.ExternalCollaborator;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ExternalCollaboratorRepository extends JpaRepository<ExternalCollaborator, Long> {
    List<ExternalCollaborator> findByProject_ProjectId(Long projectId);
}
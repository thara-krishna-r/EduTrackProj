package com.edutrack.edutrack_backend.repository;

import com.edutrack.edutrack_backend.entity.ProjectApproval;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ProjectApprovalRepository extends JpaRepository<ProjectApproval, Long> {
    // All approvals for a project
    List<ProjectApproval> findByProject_ProjectId(Long projectId);

    // All approvals by a user (approver)
    List<ProjectApproval> findByApprover_Id(Long userId);}
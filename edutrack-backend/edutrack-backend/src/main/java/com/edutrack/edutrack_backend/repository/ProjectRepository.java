package com.edutrack.edutrack_backend.repository;

import com.edutrack.edutrack_backend.entity.Project;
import com.edutrack.edutrack_backend.entity.Role;
import com.edutrack.edutrack_backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ProjectRepository extends JpaRepository<Project,Long> {
    List<Project> findByStudent(User student);
    List<Project> findByGuide(User guide);
    List<Project> findByHod(User hod);
    List<Project> findByProjectIncharge(User incharge);
    List<Project> findByStudent_Id(Long studentId);
    long countByGuide_Id(Long guideId);
    List<Project> findByStatus(String status);
    long countByStatus(String status);
    List<Project> findByGuide_Id(Long guideId);
    List<Project> findByHod_Id(Long hodId);

    List<Project> findByGuide_IdAndStatus(Long guideId, String pendingFeedback);
}

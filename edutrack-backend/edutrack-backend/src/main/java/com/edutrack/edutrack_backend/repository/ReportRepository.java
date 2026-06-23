package com.edutrack.edutrack_backend.repository;

import com.edutrack.edutrack_backend.entity.Project;
import com.edutrack.edutrack_backend.entity.Report;
import com.edutrack.edutrack_backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ReportRepository extends JpaRepository<Report, Long> {
    List<Report> findByProject(Project project);
    List<Report> findByGeneratedBy(User user);
}

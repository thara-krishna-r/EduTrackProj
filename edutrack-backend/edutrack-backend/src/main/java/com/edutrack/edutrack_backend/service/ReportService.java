package com.edutrack.edutrack_backend.service;

import com.edutrack.edutrack_backend.entity.Project;
import com.edutrack.edutrack_backend.entity.Report;
import com.edutrack.edutrack_backend.entity.User;

import java.util.List;

public interface ReportService {
    Report createReport(Report report);
    List<Report> getReportsByProject(Project project);
    List<Report> getReportsByUser(User user);
    Report getReportById(Long reportId);
    void deleteReport(Long reportId);
    List<Report> getAllReports();
}

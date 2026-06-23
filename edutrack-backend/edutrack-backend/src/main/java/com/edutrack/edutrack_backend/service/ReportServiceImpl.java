package com.edutrack.edutrack_backend.service;

import com.edutrack.edutrack_backend.entity.Project;
import com.edutrack.edutrack_backend.entity.Report;
import com.edutrack.edutrack_backend.entity.User;
import com.edutrack.edutrack_backend.repository.ReportRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class ReportServiceImpl implements ReportService {

    @Autowired
    private ReportRepository reportRepository;


    @Override
    public Report createReport(Report report) {
        report.setCreatedAt(LocalDateTime.now());
        report.setUpdatedAt(LocalDateTime.now());
        report.setGeneratedAt(LocalDateTime.now());
        return reportRepository.save(report);
    }


    @Override
    public List<Report> getReportsByProject(Project project) {
        return reportRepository.findByProject(project);
    }

    @Override
    public List<Report> getReportsByUser(User user) {
        return reportRepository.findByGeneratedBy(user);
    }

    @Override
    public Report getReportById(Long reportId) {
        Optional<Report> optionalReport = reportRepository.findById(reportId);
        return optionalReport.orElse(null);
    }

    @Override
    public void deleteReport(Long reportId) {
        reportRepository.deleteById(reportId);
    }
    
    @Override
    public List<Report> getAllReports() {
        return reportRepository.findAll();
    }
}

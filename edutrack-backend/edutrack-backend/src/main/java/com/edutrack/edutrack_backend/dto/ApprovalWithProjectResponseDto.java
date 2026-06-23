package com.edutrack.edutrack_backend.dto;

import java.time.LocalDateTime;

public class ApprovalWithProjectResponseDto {
    private Long approvalId;
    private String approvalStatus;
    private String comments;
    private LocalDateTime approvalDate;
    private String nextStage;
    private Long approverId;
    private String approverName;

    private Long projectId;
    private String projectTitle;
    private String projectStatus;

    public ApprovalWithProjectResponseDto(Long approvalId, String approvalStatus, String comments,
                                          LocalDateTime approvalDate, String nextStage,
                                          Long approverId, String approverName,
                                          Long projectId, String projectTitle, String projectStatus) {
        this.approvalId = approvalId;
        this.approvalStatus = approvalStatus;
        this.comments = comments;
        this.approvalDate = approvalDate;
        this.nextStage = nextStage;
        this.approverId = approverId;
        this.approverName = approverName;
        this.projectId = projectId;
        this.projectTitle = projectTitle;
        this.projectStatus = projectStatus;
    }

    public Long getApprovalId() {
        return approvalId;
    }

    public void setApprovalId(Long approvalId) {
        this.approvalId = approvalId;
    }

    public String getApprovalStatus() {
        return approvalStatus;
    }

    public void setApprovalStatus(String approvalStatus) {
        this.approvalStatus = approvalStatus;
    }

    public String getComments() {
        return comments;
    }

    public void setComments(String comments) {
        this.comments = comments;
    }

    public LocalDateTime getApprovalDate() {
        return approvalDate;
    }

    public void setApprovalDate(LocalDateTime approvalDate) {
        this.approvalDate = approvalDate;
    }

    public String getNextStage() {
        return nextStage;
    }

    public void setNextStage(String nextStage) {
        this.nextStage = nextStage;
    }

    public Long getApproverId() {
        return approverId;
    }

    public void setApproverId(Long approverId) {
        this.approverId = approverId;
    }

    public String getApproverName() {
        return approverName;
    }

    public void setApproverName(String approverName) {
        this.approverName = approverName;
    }

    public Long getProjectId() {
        return projectId;
    }

    public void setProjectId(Long projectId) {
        this.projectId = projectId;
    }

    public String getProjectTitle() {
        return projectTitle;
    }

    public void setProjectTitle(String projectTitle) {
        this.projectTitle = projectTitle;
    }

    public String getProjectStatus() {
        return projectStatus;
    }

    public void setProjectStatus(String projectStatus) {
        this.projectStatus = projectStatus;
    }
}

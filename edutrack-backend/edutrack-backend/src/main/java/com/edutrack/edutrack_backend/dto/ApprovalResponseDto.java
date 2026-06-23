package com.edutrack.edutrack_backend.dto;

import java.time.LocalDateTime;

public class ApprovalResponseDto {
    private Long approvalId;
    private String approvalStatus;
    private String comments;
    private LocalDateTime approvalDate;
    private String nextStage;
    private Long approverId;
    private String approverName;

    // Constructor
    public ApprovalResponseDto(Long approvalId, String approvalStatus, String comments,
                               LocalDateTime approvalDate, String nextStage,
                               Long approverId, String approverName) {
        this.approvalId = approvalId;
        this.approvalStatus = approvalStatus;
        this.comments = comments;
        this.approvalDate = approvalDate;
        this.nextStage = nextStage;
        this.approverId = approverId;
        this.approverName = approverName;
    }

    // Getters & Setters
    public Long getApprovalId() { return approvalId; }
    public void setApprovalId(Long approvalId) { this.approvalId = approvalId; }

    public String getApprovalStatus() { return approvalStatus; }
    public void setApprovalStatus(String approvalStatus) { this.approvalStatus = approvalStatus; }

    public String getComments() { return comments; }
    public void setComments(String comments) { this.comments = comments; }

    public LocalDateTime getApprovalDate() { return approvalDate; }
    public void setApprovalDate(LocalDateTime approvalDate) { this.approvalDate = approvalDate; }

    public String getNextStage() { return nextStage; }
    public void setNextStage(String nextStage) { this.nextStage = nextStage; }

    public Long getApproverId() { return approverId; }
    public void setApproverId(Long approverId) { this.approverId = approverId; }

    public String getApproverName() { return approverName; }
    public void setApproverName(String approverName) { this.approverName = approverName; }
}

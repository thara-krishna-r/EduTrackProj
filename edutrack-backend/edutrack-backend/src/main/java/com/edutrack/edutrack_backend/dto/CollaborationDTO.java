package com.edutrack.edutrack_backend.dto;

import com.edutrack.edutrack_backend.entity.Feedback;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

public class CollaborationDTO {
    private Long feedbackId;
    private String feedbackText;
    private String createdBy;
    private LocalDateTime createdAt;
    private List<CollaborationDTO> replies; // nested replies

    public CollaborationDTO(Feedback feedback) {
        this.feedbackId = feedback.getFeedbackId();
        this.feedbackText = feedback.getFeedbackText();
        this.createdAt = feedback.getCreatedAt();

        if (feedback.getFaculty() != null) {
            this.createdBy = feedback.getFaculty().getFirstname() + " " + feedback.getFaculty().getLastname();
        } else if (feedback.getStudent() != null) {
            this.createdBy = feedback.getStudent().getFirstname() + " " + feedback.getStudent().getLastname();
        } else {
            this.createdBy = "Unknown";
        }

        // map replies recursively
        this.replies = feedback.getReplies() != null
                ? feedback.getReplies().stream().map(CollaborationDTO::new).collect(Collectors.toList())
                : null;
    }

    // Getters
    public Long getFeedbackId() {
        return feedbackId;
    }

    public String getFeedbackText() {
        return feedbackText;
    }

    public String getCreatedBy() {
        return createdBy;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public List<CollaborationDTO> getReplies() {
        return replies;
    }
}

package com.edutrack.edutrack_backend.dto;

import com.edutrack.edutrack_backend.entity.Feedback;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

public class QueryResponseDto {
    private Long id;
    private String feedbackText;
    private LocalDateTime createdAt;
    private List<String> replies;
    private String studentName;
    private String studentEmail;


    public QueryResponseDto() {}

    public QueryResponseDto(Feedback feedback) {
        this.id = feedback.getFeedbackId();
        this.feedbackText = feedback.getFeedbackText();
        this.createdAt = feedback.getCreatedAt();
        this.replies = feedback.getReplies() != null
                ? feedback.getReplies().stream()
                .map(Feedback::getFeedbackText)
                .collect(Collectors.toList())
                : List.of();

        if (feedback.getStudent() != null) {
            this.studentName = feedback.getStudent().getFirstname() + " " + feedback.getStudent().getLastname();
            this.studentEmail = feedback.getStudent().getEmail();
        }
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getFeedbackText() {
        return feedbackText;
    }

    public void setFeedbackText(String feedbackText) {
        this.feedbackText = feedbackText;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public List<String> getReplies() {
        return replies;
    }

    public void setReplies(List<String> replies) {
        this.replies = replies;
    }

    public String getStudentName() {
        return studentName;
    }

    public void setStudentName(String studentName) {
        this.studentName = studentName;
    }

    public String getStudentEmail() {
        return studentEmail;
    }

    public void setStudentEmail(String studentEmail) {
        this.studentEmail = studentEmail;
    }
// Getters and setters …
}

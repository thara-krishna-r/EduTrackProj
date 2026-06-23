package com.edutrack.edutrack_backend.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
@Table(name = "feedback")
public class Feedback {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long feedbackId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "project_id", nullable = false)
    private Project project;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "student_id", nullable = true)
    private User student;  // who asked query

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "faculty_id", nullable = true)
    private User faculty;  // who replied (Guide/HOD/Incharge)

    @Column(name = "feedback_text", nullable = false, length = 500)
    private String feedbackText;

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    // 🔑 Self-referencing relationship for threaded queries
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "parent_query_id")
    private Feedback parentQuery;   // NULL = it's a query, NOT NULL = it's a reply

    @OneToMany(mappedBy = "parentQuery", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Feedback> replies = new ArrayList<>();


    // ===== Getters & Setters =====
    public Long getFeedbackId() {
        return feedbackId;
    }

    public void setFeedbackId(Long feedbackId) {
        this.feedbackId = feedbackId;
    }

    public Project getProject() {
        return project;
    }

    public void setProject(Project project) {
        this.project = project;
    }

    public User getStudent() {
        return student;
    }

    public void setStudent(User student) {
        this.student = student;
    }

    public User getFaculty() {
        return faculty;
    }

    public void setFaculty(User faculty) {
        this.faculty = faculty;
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

    public Feedback getParentQuery() {
        return parentQuery;
    }

    public void setParentQuery(Feedback parentQuery) {
        this.parentQuery = parentQuery;
    }

    public List<Feedback> getReplies() {
        return replies;
    }

    public void setReplies(List<Feedback> replies) {
        this.replies = replies;
    }
}
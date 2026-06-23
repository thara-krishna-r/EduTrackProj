package com.edutrack.edutrack_backend.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "project_tags")
public class ProjectTag {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "project_tag_id")
    private Long projectTagId;

    // Many-to-One with Project
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "project_id", nullable = false)
    private Project project;

    // Many-to-One with Tag
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "tag_id", nullable = false)
    private Tag tag;

    // Constructors
    public ProjectTag() {}

    public ProjectTag(Project project, Tag tag) {
        this.project = project;
        this.tag = tag;
    }

    // Getters and Setters
    public Long getProjectTagId() {
        return projectTagId;
    }

    public void setProjectTagId(Long projectTagId) {
        this.projectTagId = projectTagId;
    }

    public Project getProject() {
        return project;
    }

    public void setProject(Project project) {
        this.project = project;
    }

    public Tag getTag() {
        return tag;
    }

    public void setTag(Tag tag) {
        this.tag = tag;
    }
}

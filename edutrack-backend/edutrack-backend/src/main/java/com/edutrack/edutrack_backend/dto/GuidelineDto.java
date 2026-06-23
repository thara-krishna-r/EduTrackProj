package com.edutrack.edutrack_backend.dto;

import com.edutrack.edutrack_backend.entity.DocumentVersion;

import java.time.LocalDateTime;

public class GuidelineDto {
    private Long versionId;
    private String docName;
    private String description;
    private Integer versionNo;
    private String filePath;
    private LocalDateTime uploadDate;

    public GuidelineDto(DocumentVersion dv) {
        this.versionId = dv.getVersionId();
        this.docName = dv.getDocName();
        this.description = dv.getDescription();
        this.versionNo = dv.getVersionNo();
        this.filePath = dv.getFilePath();
        this.uploadDate = dv.getUploadDate();
    }

    // ✅ Getters & Setters
    public Long getVersionId() { return versionId; }
    public void setVersionId(Long versionId) { this.versionId = versionId; }

    public String getDocName() { return docName; }
    public void setDocName(String docName) { this.docName = docName; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public Integer getVersionNo() { return versionNo; }
    public void setVersionNo(Integer versionNo) { this.versionNo = versionNo; }

    public String getFilePath() { return filePath; }
    public void setFilePath(String filePath) { this.filePath = filePath; }

    public LocalDateTime getUploadDate() { return uploadDate; }
    public void setUploadDate(LocalDateTime uploadDate) { this.uploadDate = uploadDate; }
}


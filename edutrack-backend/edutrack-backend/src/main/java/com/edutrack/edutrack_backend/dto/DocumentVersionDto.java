package com.edutrack.edutrack_backend.dto;

import java.time.LocalDateTime;

import com.edutrack.edutrack_backend.entity.DocumentVersion;

public class DocumentVersionDto {

	private Long versionId;
    private String docName;
    private Integer versionNo;
    private String description;
    private String filePath;
    private LocalDateTime uploadDate;

    private Long projectId;
    private String projectTitle;

    private Long uploadedById;
    private String uploadedByName;

    public DocumentVersionDto(DocumentVersion doc) {
        this.versionId = doc.getVersionId();
        this.docName = doc.getDocName();
        this.versionNo = doc.getVersionNo();
        this.description = doc.getDescription();
        this.filePath = doc.getFilePath();
        this.uploadDate = doc.getUploadDate();

        if (doc.getProject() != null) {
            this.projectId = doc.getProject().getProjectId();
            this.projectTitle = doc.getProject().getProjectTitle();
        }

        if (doc.getUploadedBy() != null) {
            this.uploadedById = doc.getUploadedBy().getId();
            this.uploadedByName =
                    doc.getUploadedBy().getFirstname()
                    + " "
                    + doc.getUploadedBy().getLastname();
        }
    }

	public Long getVersionId() {
		return versionId;
	}

	public void setVersionId(Long versionId) {
		this.versionId = versionId;
	}

	public String getDocName() {
		return docName;
	}

	public void setDocName(String docName) {
		this.docName = docName;
	}

	public Integer getVersionNo() {
		return versionNo;
	}

	public void setVersionNo(Integer versionNo) {
		this.versionNo = versionNo;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	public String getFilePath() {
		return filePath;
	}

	public void setFilePath(String filePath) {
		this.filePath = filePath;
	}

	public LocalDateTime getUploadDate() {
		return uploadDate;
	}

	public void setUploadDate(LocalDateTime uploadDate) {
		this.uploadDate = uploadDate;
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

	public Long getUploadedById() {
		return uploadedById;
	}

	public void setUploadedById(Long uploadedById) {
		this.uploadedById = uploadedById;
	}

	public String getUploadedByName() {
		return uploadedByName;
	}

	public void setUploadedByName(String uploadedByName) {
		this.uploadedByName = uploadedByName;
	}
}
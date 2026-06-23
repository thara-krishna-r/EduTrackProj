package com.edutrack.edutrack_backend.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import java.sql.Timestamp;

/**
 * The User entity represents the 'users' table in the database.
 * It stores information about all system users, such as students, guides,
 * HODs, project in-charges, and admins.
 *
 * Key Features:
 * - Each user has a unique username and email.
 * - Role is mapped through a Many-to-One relationship.
 * - Stores profile picture, department, and account status.
 * - Tracks creation and last update timestamps.
 * - Contains a reset token for password recovery.
 */
@Entity
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
@Table(name = "users")
public class User {

    /** Primary key for the User table */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** Unique username for login (max length 50) */
    @Column(name = "user_name", nullable = false, unique = true, length = 50)
    private String username;

    /** User's email address (must be unique) */
    @Column(name = "email", nullable = false, unique = true, length = 100)
    private String email;

    /** User password (encrypted in the database) */
    @Column(name = "password", nullable = false, length = 100)
    private String password;

    /** User’s first name */
    @Column(name = "first_name", nullable = false, length = 50)
    private String firstname;

    /** User’s last name */
    @Column(name = "last_name", nullable = false, length = 50)
    private String lastname;

    /**
     * Each user has one role (e.g., Student, Guide, HOD, Admin).
     * Role is mapped through a Many-to-One relationship.
     */
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "role_id", nullable = false)
    private Role role;

    /** Profile picture URL of the user */
    @Column(name = "prfl_pic_url", nullable = false, length = 2048)
    private String profilePictureUrl;

    /** User’s phone number */
    @Column(name = "phone_number", nullable = false, length = 15)
    private String phoneNumber;

    /** Account status (e.g., Active/Inactive) */
    @Column(name = "status", nullable = false, length = 20)
    private String status;

    /** Timestamp when the user account was created */
    @Column(name = "created_at", nullable = false)
    private Timestamp createdAt;

    /** Timestamp when the user record was last updated */
    @Column(name = "updated_at", nullable = false)
    private Timestamp updatedAt;

    /** Token for resetting password (length 10) */
    @Column(name = "reset_token", nullable = false, length = 10)
    private String resetToken;

    /** Department of the user (e.g., CSE, ECE, IT) */
    @Column(name = "department", nullable = false, length = 100)
    private String department;

    // ---------------- Getters and Setters ----------------

    /**
     * Returns the unique user ID.
     * @return id - the user ID
     */
    public Long getId() {
        return id;
    }

    /**
     * Sets the unique user ID.
     * @param id - the user ID to set
     */
    public void setId(Long id) {
        this.id = id;
    }

    /**
     * Returns the username.
     * @return username for login/authentication
     */
    public String getUsername() {
        return username;
    }

    /**
     * Sets the username.
     * @param username - unique username for the user
     */
    public void setUsername(String username) {
        this.username = username;
    }

    /**
     * Returns the user's email.
     * @return email
     */
    public String getEmail() {
        return email;
    }

    /**
     * Sets the user's email.
     * @param email - unique email address
     */
    public void setEmail(String email) {
        this.email = email;
    }

    /**
     * Returns the encrypted password.
     * @return password
     */
    public String getPassword() {
        return password;
    }

    /**
     * Sets the user's password.
     * @param password - encrypted password
     */
    public void setPassword(String password) {
        this.password = password;
    }

    /**
     * Returns the user's first name.
     * @return firstname
     */
    public String getFirstname() {
        return firstname;
    }

    /**
     * Sets the user's first name.
     * @param firstname - first name
     */
    public void setFirstname(String firstname) {
        this.firstname = firstname;
    }

    /**
     * Returns the user's last name.
     * @return lastname
     */
    public String getLastname() {
        return lastname;
    }

    /**
     * Sets the user's last name.
     * @param lastname - last name
     */
    public void setLastname(String lastname) {
        this.lastname = lastname;
    }

    /**
     * Returns the user's role.
     * @return role
     */
    public Role getRole() {
        return role;
    }

    /**
     * Sets the user's role.
     * @param role - role entity
     */
    public void setRole(Role role) {
        this.role = role;
    }

    /**
     * Returns the profile picture URL.
     * @return profilePictureUrl
     */
    public String getProfilePictureUrl() {
        return profilePictureUrl;
    }

    /**
     * Sets the profile picture URL.
     * @param profilePictureUrl - URL of profile picture
     */
    public void setProfilePictureUrl(String profilePictureUrl) {
        this.profilePictureUrl = profilePictureUrl;
    }

    /**
     * Returns the user's phone number.
     * @return phoneNumber
     */
    public String getPhoneNumber() {
        return phoneNumber;
    }

    /**
     * Sets the user's phone number.
     * @param phoneNumber - phone number
     */
    public void setPhoneNumber(String phoneNumber) {
        this.phoneNumber = phoneNumber;
    }

    /**
     * Returns the account status.
     * @return status
     */
    public String getStatus() {
        return status;
    }

    /**
     * Sets the account status.
     * @param status - e.g., Active/Inactive
     */
    public void setStatus(String status) {
        this.status = status;
    }

    /**
     * Returns the account creation timestamp.
     * @return createdAt
     */
    public Timestamp getCreatedAt() {
        return createdAt;
    }

    /**
     * Sets the account creation timestamp.
     * @param createdAt - creation time
     */
    public void setCreatedAt(Timestamp createdAt) {
        this.createdAt = createdAt;
    }

    /**
     * Returns the last updated timestamp.
     * @return updatedAt
     */
    public Timestamp getUpdatedAt() {
        return updatedAt;
    }

    /**
     * Sets the last updated timestamp.
     * @param updatedAt - last update time
     */
    public void setUpdatedAt(Timestamp updatedAt) {
        this.updatedAt = updatedAt;
    }

    /**
     * Returns the reset token for password recovery.
     * @return resetToken
     */
    public String getResetToken() {
        return resetToken;
    }

    /**
     * Sets the reset token for password recovery.
     * @param resetToken - 10-character token
     */
    public void setResetToken(String resetToken) {
        this.resetToken = resetToken;
    }

    /**
     * Returns the department of the user.
     * @return department
     */
    public String getDepartment() {
        return department;
    }

    /**
     * Sets the department of the user.
     * @param department - e.g., CSE, ECE
     */
    public void setDepartment(String department) {
        this.department = department;
    }

	@Override
	public String toString() {
		return "User [id=" + id + ", username=" + username + ", email=" + email + ", password=" + password
				+ ", firstname=" + firstname + ", lastname=" + lastname + ", role=" + role + ", profilePictureUrl="
				+ profilePictureUrl + ", phoneNumber=" + phoneNumber + ", status=" + status + ", createdAt=" + createdAt
				+ ", updatedAt=" + updatedAt + ", resetToken=" + resetToken + ", department=" + department + "]";
	} 
    
}

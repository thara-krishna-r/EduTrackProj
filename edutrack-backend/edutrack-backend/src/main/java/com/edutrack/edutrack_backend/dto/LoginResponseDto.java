package com.edutrack.edutrack_backend.dto;




public class LoginResponseDto {
    private  Long id;
    private String email;
    private String role;
    private boolean isProfileComplete;

    public LoginResponseDto(Long id, String email, String role, boolean isProfileComplete) {
        this.id = id;
        this.email = email;
        this.role = role;
        this.isProfileComplete = isProfileComplete;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public boolean isProfileComplete() {
        return isProfileComplete;
    }

    public void setProfileComplete(boolean profileComplete) {
        isProfileComplete = profileComplete;
    }
}

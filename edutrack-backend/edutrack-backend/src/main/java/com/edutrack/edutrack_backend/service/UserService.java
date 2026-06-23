package com.edutrack.edutrack_backend.service;

import com.edutrack.edutrack_backend.dto.LoginDto;
import com.edutrack.edutrack_backend.dto.LoginResponseDto;
import com.edutrack.edutrack_backend.dto.ProfileCompleteDto;
import com.edutrack.edutrack_backend.dto.UserDto;
import com.edutrack.edutrack_backend.entity.Project;
import com.edutrack.edutrack_backend.entity.Role;
import com.edutrack.edutrack_backend.entity.User;
import com.edutrack.edutrack_backend.exceptions.InvalidCredentialsException;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface UserService {
    public void insertUser(UserDto userDto);

    public LoginResponseDto loginUser(LoginDto loginDto) throws InvalidCredentialsException;

    public void profileComplete(String email, String phoneNumber, String department, MultipartFile profilePic) throws InvalidCredentialsException;
    public void assignRole(Role role);
    void uploadGuidelines(MultipartFile file, String description, Long adminId);
    Long getCurrentUserId();

    void assignRoleToUser(Long userId, Long roleId);

    List<Project> findByStatus(String pending);
    
    public String generateResetToken(String email);

    void resetPassword(
            String email,
            String token,
            String newPassword
    );
}

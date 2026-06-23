package com.edutrack.edutrack_backend.controller;

import com.edutrack.edutrack_backend.dto.LoginDto;
import com.edutrack.edutrack_backend.dto.LoginResponseDto;
import com.edutrack.edutrack_backend.dto.ProfileCompleteDto;
import com.edutrack.edutrack_backend.dto.UserDto;
import com.edutrack.edutrack_backend.entity.Project;
import com.edutrack.edutrack_backend.entity.Role;
import com.edutrack.edutrack_backend.entity.User;
import com.edutrack.edutrack_backend.exceptions.InvalidCredentialsException;
import com.edutrack.edutrack_backend.service.BaseUserService;
import com.edutrack.edutrack_backend.service.UserService;

import org.hibernate.internal.build.AllowSysOut;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;

@RestController
@RequestMapping("/users")
@CrossOrigin(origins = "http://localhost:5173")

public class UserController {
    @Autowired
    UserService userService;
    @Autowired
    BaseUserService baseUserService;

    @PostMapping("/register")
    public ResponseEntity<String> registerUser(@RequestBody UserDto userDto) {

        userService.insertUser(userDto);
        return ResponseEntity.ok("User Registered Successfully");
    }

    @PostMapping("/login")
    public LoginResponseDto loginUser(@RequestBody LoginDto loginDto) throws InvalidCredentialsException {
        return userService.loginUser(loginDto);
    }
    
    @PostMapping("/forgot-password")
    public ResponseEntity<String> forgotPassword(
            @RequestParam String email) {

        String token =
                userService.generateResetToken(email);

        return ResponseEntity.ok(token);
    }
    @PostMapping("/reset-password")
    public ResponseEntity<String>
    resetPassword(
            @RequestParam String email,
            @RequestParam String token,
            @RequestParam String newPassword
    ) {

        userService.resetPassword(
                email,
                token,
                newPassword
        );

        return ResponseEntity.ok(
                "Password reset successful"
        );
    }
    @PostMapping("/profile-complete")
    public ResponseEntity<String> profileComplete(
            @RequestParam("email") String email,
            @RequestParam("phoneNumber") String phoneNumber,
            @RequestParam("department") String department,
            @RequestParam("profilePic") MultipartFile profilePic) throws InvalidCredentialsException {
        userService.profileComplete(email, phoneNumber, department, profilePic);
        return ResponseEntity.ok("Profile updated successfully!");
    }
    @GetMapping
    public List<User> getAllUsers() {
        return baseUserService.getAllUsers();
    }
    @GetMapping("/{id}")
    public User getUserById(@PathVariable Long id) {
        return baseUserService.getUserById(id);
    }
    @PutMapping("/{id}")
    public User updateUser(@PathVariable Long id, @RequestBody User user) {
    	
        return baseUserService.updateUser(id, user);
    }

    @DeleteMapping("/{id}")
    public void deleteUser(@PathVariable Long id) {
        baseUserService.deleteUser(id);
    }

    @PostMapping("/upload-guidelines")
    public ResponseEntity<String> uploadGuidelines(
            @RequestParam("file") MultipartFile file,
            @RequestParam(value = "description", required = false) String description,
            @RequestParam("adminId") Long adminId) {
        try {
            userService.uploadGuidelines(file, description, adminId);
            return ResponseEntity.ok("✅ Guidelines uploaded successfully!");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("❌ Failed to upload guidelines");
        }
    }
    @GetMapping("/projects/pending")
    public List<Project> getAllPendingProjects() {
        return userService.findByStatus("PENDING");
    }
@PostMapping("/assign-roles")
public ResponseEntity<String> assignRoleToUser(@RequestParam Long userId, @RequestParam Long roleId) {
    userService.assignRoleToUser(userId, roleId);
    return ResponseEntity.ok("Role assigned successfully");
}

    @GetMapping("/guidelines")
    public ResponseEntity<Resource> getGuidelines() {
        try {
            Path path = Paths.get("uploads/guidelines/latest.pdf"); // Adjust if needed
            Resource resource = new FileSystemResource(path);
            return ResponseEntity.ok()
                    .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=" + path.getFileName())
                    .body(resource);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }


}



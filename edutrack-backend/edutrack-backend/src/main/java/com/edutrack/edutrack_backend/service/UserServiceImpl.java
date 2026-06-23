package com.edutrack.edutrack_backend.service;

import com.edutrack.edutrack_backend.dto.LoginDto;
import com.edutrack.edutrack_backend.dto.LoginResponseDto;
import com.edutrack.edutrack_backend.dto.UserDto;
import com.edutrack.edutrack_backend.entity.*;
import com.edutrack.edutrack_backend.exceptions.InvalidCredentialsException;
import com.edutrack.edutrack_backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.sql.Timestamp;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class UserServiceImpl implements UserService, BaseUserService {
	@Autowired
	UserRepository userRepository;
	@Autowired
	RoleRepository roleRepository;
	@Autowired
	ProjectRepository projectRepository;
	@Autowired
	DocumentVersionRepository documentVersionRepository;
	@Autowired
	private DocumentVersionService documentVersionService;
	@Autowired
	private PasswordEncoder passwordEncoder;
	@Autowired
	AuditLogRepository auditLogRepository;
	@Autowired
	private SettingService settingService;

	@Override
	public void insertUser(UserDto userDto) {
		User user = new User();
		user.setUsername(userDto.getEmail());
		user.setEmail(userDto.getEmail());
		user.setFirstname(userDto.getFirstName());
		user.setLastname(userDto.getLastName());
		user.setPassword(passwordEncoder.encode(userDto.getPassword()));
		Role role = roleRepository.findByRoleName(userDto.getRoleName());
		if (role == null) {
			throw new RuntimeException("Role not found: " + userDto.getRoleName());
		}
		user.setRole(role);
		user.setProfilePictureUrl("default.jpg");
		user.setPhoneNumber("0000000000");
		user.setStatus("ACTIVE");
		user.setCreatedAt(new Timestamp(System.currentTimeMillis()));
		user.setUpdatedAt(new Timestamp(System.currentTimeMillis()));
		user.setResetToken("0000");
		user.setDepartment("General");
		userRepository.save(user);
	}
	
	@Override
	public String generateResetToken(String email) {

	    User user = userRepository.findByEmail(email);

	    if (user == null) {
	        throw new RuntimeException("User not found");
	    }

	    String token =
	            String.valueOf(
	                    (int)(Math.random() * 9000) + 1000
	            );

	    user.setResetToken(token);

	    userRepository.save(user);

	    return token;   // ✅ Add here
	}
	
	@Override
	public void resetPassword(
	        String email,
	        String token,
	        String newPassword
	) {

	    User user =
	            userRepository.findByEmail(email);

	    if(user == null) {
	        throw new RuntimeException(
	                "User not found"
	        );
	    }

	    if(!user.getResetToken().equals(token)) {
	        throw new RuntimeException(
	                "Invalid token"
	        );
	    }

	    user.setPassword(
	            passwordEncoder.encode(
	                    newPassword
	            )
	    );

	    user.setResetToken("0000");

	    userRepository.save(user);
	}

	@Override
	public LoginResponseDto loginUser(LoginDto loginDto) throws InvalidCredentialsException {
		User user = userRepository.findByEmail(loginDto.getEmail());
		if (user == null) {
			throw new InvalidCredentialsException("User not found with email: " + loginDto.getEmail());
		}
		if (!passwordEncoder.matches(loginDto.getPassword(), user.getPassword())) {
			throw new InvalidCredentialsException("Incorrect password");
		}
		boolean isProfileComplete = !user.getPhoneNumber().equals("0000000000")
				&& !user.getProfilePictureUrl().equals("default.jpg") && !user.getDepartment().equals("General");

		return new LoginResponseDto(user.getId(), user.getEmail(), user.getRole().getRoleName(), isProfileComplete);
	}

	@Override
	public void profileComplete(String email, String phoneNumber, String department, MultipartFile profilePic)
			throws InvalidCredentialsException {
		User user = userRepository.findByEmail(email);
		if (user == null) {
			throw new InvalidCredentialsException("User not found with email: " + email);
		}

		// Save profile picture
		String uploadDir = "uploads/";
		String fileName = System.currentTimeMillis() + "_" + profilePic.getOriginalFilename();
		try {
			Path filePath = Paths.get(uploadDir + fileName);
			Files.createDirectories(filePath.getParent());
			Files.write(filePath, profilePic.getBytes());
		} catch (IOException e) {
			throw new RuntimeException("Failed to store file", e);
		}

		// Update user fields
		user.setPhoneNumber(phoneNumber);
		user.setDepartment(department);
		user.setProfilePictureUrl("/" + uploadDir + fileName);
		userRepository.save(user);

		// ✅ Update the setting after profile completion
		settingService.saveOrUpdateSetting(user.getId(), // user performing action
				"PROFILE_COMPLETION", // key
				"COMPLETED", // value
				"User has completed profile");
	}

	@Override
	public List<User> getAllUsers() {
		return userRepository.findAll();
	}

	@Override
	public User getUserById(Long id) {
		return userRepository.findById(id).orElseThrow(() -> new RuntimeException("User not Found"));
	}

	@Override
	public User updateUser(Long id, User user) {
		User existingUser = getUserById(id);
		if (user.getUsername() != null)
			existingUser.setUsername(user.getUsername());
		if (user.getEmail() != null)
			existingUser.setEmail(user.getEmail());
		if (user.getFirstname() != null)
			existingUser.setFirstname(user.getFirstname());
		if (user.getLastname() != null)
			existingUser.setLastname(user.getLastname());
		if (user.getRole() != null && user.getRole().getRoleName() != null) {
			Role dbRole = roleRepository.findByRoleName(user.getRole().getRoleName());
			if (dbRole == null) {
				throw new RuntimeException("Role not found: " + user.getRole().getRoleName());
			}
			existingUser.setRole(dbRole);
		}
		if (user.getPhoneNumber() != null)
			existingUser.setPhoneNumber(user.getPhoneNumber());
		if (user.getStatus() != null)
			existingUser.setStatus(user.getStatus());
		if (user.getDepartment() != null)
			existingUser.setDepartment(user.getDepartment());
		if (user.getProfilePictureUrl() != null)
			existingUser.setProfilePictureUrl(user.getProfilePictureUrl());
		return userRepository.save(existingUser);
	}

	@Override
	public void deleteUser(Long id) {
		User user = getUserById(id);
		user.setStatus("INACTIVE"); // 👈 just mark inactive
		userRepository.save(user);
	}

	@Override
	public void assignRole(Role role) {
		roleRepository.save(role);
	}

	@Override
	public void uploadGuidelines(MultipartFile file, String description, Long adminId) {
		try {
			// ✅ Make sure uploads folder exists
			String uploadDir = "uploads/guidelines/";
			Files.createDirectories(Paths.get(uploadDir));

			// ✅ Save file with unique name
			String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();
			Path filePath = Paths.get(uploadDir + fileName);
			Files.write(filePath, file.getBytes());

			// ✅ Fetch admin who uploaded
			User admin = userRepository.findById(adminId).orElseThrow(() -> new RuntimeException("Admin not found"));

			// ✅ Calculate next version number
			int nextVersion = 1;
			List<DocumentVersion> existing = documentVersionRepository
					.findByDocNameOrderByVersionNoDesc("Project Guidelines");
			if (!existing.isEmpty()) {
				nextVersion = existing.get(0).getVersionNo() + 1;
			}

			// ✅ Save entry in DB
			DocumentVersion doc = new DocumentVersion();
			doc.setDocName("Project Guidelines");
			doc.setFilePath(filePath.toString()); // 🔑 stored path
			doc.setDescription(description);
			doc.setVersionNo(nextVersion);
			doc.setUploadedBy(admin);

			documentVersionRepository.save(doc);

		} catch (Exception e) {
			throw new RuntimeException("Failed to upload guidelines", e);
		}
	}

	@Override
	public Long getCurrentUserId() {
		return 1L;
	}

	@Override
	public void assignRoleToUser(Long userId, Long roleId) {
		User user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
		Role role = roleRepository.findById(roleId).orElseThrow(() -> new RuntimeException("Role not found"));
		user.setRole(role);
		userRepository.save(user);
	}

	@Override
	public List<Project> findByStatus(String status) {
		return projectRepository.findByStatus(status);
	}

}

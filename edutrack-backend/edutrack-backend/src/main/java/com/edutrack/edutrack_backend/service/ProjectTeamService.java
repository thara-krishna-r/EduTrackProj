package com.edutrack.edutrack_backend.service;
import com.edutrack.edutrack_backend.entity.Project;
import com.edutrack.edutrack_backend.entity.ProjectTeam;
import com.edutrack.edutrack_backend.entity.User;
import com.edutrack.edutrack_backend.repository.ProjectRepository;
import com.edutrack.edutrack_backend.repository.ProjectTeamRepository;
import com.edutrack.edutrack_backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.sql.Timestamp;
import java.util.List;

@Service
public class ProjectTeamService {

    @Autowired
    private ProjectTeamRepository projectTeamRepository;

    @Autowired
    private ProjectRepository projectRepository;

    @Autowired
    private UserRepository userRepository;

    public ProjectTeam addUserToProject(Long projectId, Long userId, String teamRole) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new RuntimeException("Project not found"));
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        ProjectTeam team = new ProjectTeam(project, user, teamRole, new Timestamp(System.currentTimeMillis()));
        return projectTeamRepository.save(team);
    }

    public List<ProjectTeam> getMembersByProject(Long projectId) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new RuntimeException("Project not found"));
        return projectTeamRepository.findByProject(project);
    }

    public List<ProjectTeam> getProjectsByUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return projectTeamRepository.findByStudent(user);
    }
}
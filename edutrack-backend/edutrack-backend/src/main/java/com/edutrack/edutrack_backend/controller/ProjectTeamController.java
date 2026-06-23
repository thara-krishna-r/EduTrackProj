package com.edutrack.edutrack_backend.controller;

import com.edutrack.edutrack_backend.entity.ProjectTeam;
import com.edutrack.edutrack_backend.service.ProjectTeamService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/project-teams")
@CrossOrigin(origins = "http://localhost:5173")
public class ProjectTeamController {

    @Autowired
    private ProjectTeamService projectTeamService;

    @PostMapping("/add")
    public ProjectTeam addMember(
            @RequestParam Long projectId,
            @RequestParam Long userId,
            @RequestParam String teamRole) {
        return projectTeamService.addUserToProject(projectId, userId, teamRole);
    }

    @GetMapping("/by-project/{projectId}")
    public List<ProjectTeam> getMembersByProject(@PathVariable Long projectId) {
        return projectTeamService.getMembersByProject(projectId);
    }

    @GetMapping("/by-user/{userId}")
    public List<ProjectTeam> getProjectsByUser(@PathVariable Long userId) {
        return projectTeamService.getProjectsByUser(userId);
    }
}

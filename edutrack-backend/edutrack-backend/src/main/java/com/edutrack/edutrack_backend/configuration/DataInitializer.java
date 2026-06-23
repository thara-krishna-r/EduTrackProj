package com.edutrack.edutrack_backend.configuration;

import com.edutrack.edutrack_backend.entity.Permission;
import com.edutrack.edutrack_backend.entity.Role;
import com.edutrack.edutrack_backend.repository.PermissionRepository;
import com.edutrack.edutrack_backend.repository.RoleRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.Set;

@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner initRolesAndPermissions(
            RoleRepository roleRepo,
            PermissionRepository permRepo) {

        return args -> {

            // ==================================================
            // PERMISSIONS
            // ==================================================

            Permission manageUsers =
                    permRepo.findByPermissionName("MANAGE_USERS")
                            .orElseGet(() ->
                                    permRepo.save(
                                            new Permission(
                                                    "MANAGE_USERS",
                                                    "Create, update and delete users"
                                            )
                                    ));

            Permission viewProjects =
                    permRepo.findByPermissionName("VIEW_PROJECTS")
                            .orElseGet(() ->
                                    permRepo.save(
                                            new Permission(
                                                    "VIEW_PROJECTS",
                                                    "View project details"
                                            )
                                    ));

            Permission approveProjects =
                    permRepo.findByPermissionName("APPROVE_PROJECTS")
                            .orElseGet(() ->
                                    permRepo.save(
                                            new Permission(
                                                    "APPROVE_PROJECTS",
                                                    "Approve or reject projects"
                                            )
                                    ));

            Permission assignGuides =
                    permRepo.findByPermissionName("ASSIGN_GUIDES")
                            .orElseGet(() ->
                                    permRepo.save(
                                            new Permission(
                                                    "ASSIGN_GUIDES",
                                                    "Assign guide to project"
                                            )
                                    ));

            Permission assignTasks =
                    permRepo.findByPermissionName("ASSIGN_TASKS")
                            .orElseGet(() ->
                                    permRepo.save(
                                            new Permission(
                                                    "ASSIGN_TASKS",
                                                    "Assign tasks to students"
                                            )
                                    ));

            Permission uploadGuidelines =
                    permRepo.findByPermissionName("UPLOAD_GUIDELINES")
                            .orElseGet(() ->
                                    permRepo.save(
                                            new Permission(
                                                    "UPLOAD_GUIDELINES",
                                                    "Upload project guidelines"
                                            )
                                    ));

            Permission manageTemplates =
                    permRepo.findByPermissionName("MANAGE_TEMPLATES")
                            .orElseGet(() ->
                                    permRepo.save(
                                            new Permission(
                                                    "MANAGE_TEMPLATES",
                                                    "Upload and manage templates"
                                            )
                                    ));

            Permission generateReports =
                    permRepo.findByPermissionName("GENERATE_REPORTS")
                            .orElseGet(() ->
                                    permRepo.save(
                                            new Permission(
                                                    "GENERATE_REPORTS",
                                                    "Generate project reports"
                                            )
                                    ));

            Permission viewReports =
                    permRepo.findByPermissionName("VIEW_REPORTS")
                            .orElseGet(() ->
                                    permRepo.save(
                                            new Permission(
                                                    "VIEW_REPORTS",
                                                    "View generated reports"
                                            )
                                    ));

            Permission manageSettings =
                    permRepo.findByPermissionName("MANAGE_SETTINGS")
                            .orElseGet(() ->
                                    permRepo.save(
                                            new Permission(
                                                    "MANAGE_SETTINGS",
                                                    "Manage system settings"
                                            )
                                    ));

            Permission manageCategories =
                    permRepo.findByPermissionName("MANAGE_CATEGORIES")
                            .orElseGet(() ->
                                    permRepo.save(
                                            new Permission(
                                                    "MANAGE_CATEGORIES",
                                                    "Manage project categories"
                                            )
                                    ));

            Permission manageTags =
                    permRepo.findByPermissionName("MANAGE_TAGS")
                            .orElseGet(() ->
                                    permRepo.save(
                                            new Permission(
                                                    "MANAGE_TAGS",
                                                    "Manage project tags"
                                            )
                                    ));

            // ==================================================
            // ADMIN
            // ==================================================

            Role admin = roleRepo.findByRoleName("ADMIN");

            if (admin == null) {
                admin = new Role();
                admin.setRoleName("ADMIN");
                admin.setRoleDescription(
                        "System administrator with full access"
                );
            }

            admin.setPermissions(Set.of(
                    manageUsers,
                    viewProjects,
                    approveProjects,
                    assignGuides,
                    assignTasks,
                    uploadGuidelines,
                    manageTemplates,
                    generateReports,
                    viewReports,
                    manageSettings,
                    manageCategories,
                    manageTags
            ));

            roleRepo.save(admin);

            // ==================================================
            // STUDENT
            // ==================================================

            Role student = roleRepo.findByRoleName("STUDENT");

            if (student == null) {
                student = new Role();
                student.setRoleName("STUDENT");
                student.setRoleDescription(
                        "Student role with limited permissions"
                );
            }

            student.setPermissions(Set.of(
                    viewProjects
            ));

            roleRepo.save(student);

            // ==================================================
            // INTERNAL GUIDE
            // ==================================================

            Role guide = roleRepo.findByRoleName("INTERNAL_GUIDE");

            if (guide == null) {
                guide = new Role();
                guide.setRoleName("INTERNAL_GUIDE");
                guide.setRoleDescription(
                        "Faculty guide responsible for project review"
                );
            }

            guide.setPermissions(Set.of(
                    viewProjects,
                    assignTasks,
                    approveProjects,
                    viewReports
            ));

            roleRepo.save(guide);

            // ==================================================
            // HOD
            // ==================================================

            Role hod = roleRepo.findByRoleName("HOD");

            if (hod == null) {
                hod = new Role();
                hod.setRoleName("HOD");
                hod.setRoleDescription(
                        "Head of Department"
                );
            }

            hod.setPermissions(Set.of(
                    viewProjects,
                    approveProjects,
                    viewReports,
                    generateReports
            ));

            roleRepo.save(hod);

            // ==================================================
            // PROJECT IN CHARGE
            // ==================================================

            Role incharge =
                    roleRepo.findByRoleName("PROJECT_IN_CHARGE");

            if (incharge == null) {
                incharge = new Role();
                incharge.setRoleName("PROJECT_IN_CHARGE");
                incharge.setRoleDescription(
                        "Project In Charge"
                );
            }

            incharge.setPermissions(Set.of(
                    viewProjects,
                    approveProjects,
                    assignGuides,
                    viewReports
            ));

            roleRepo.save(incharge);

            System.out.println(
                    "Roles and Permissions initialized successfully."
            );
        };
    }
}
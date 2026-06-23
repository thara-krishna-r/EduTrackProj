package com.edutrack.edutrack_backend.controller;

import com.edutrack.edutrack_backend.entity.Permission;
import com.edutrack.edutrack_backend.service.PermissionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/permissions")
@CrossOrigin(origins = "http://localhost:5173")
public class PermissionController {

    @Autowired
    private PermissionService permissionService;

    @GetMapping("/all")
    public ResponseEntity<List<Permission>> getAllPermissions() {
        return ResponseEntity.ok(
                permissionService.getAllPermissions()
        );
    }

    @PostMapping("/create")
    public ResponseEntity<Permission> createPermission(
            @RequestBody Permission permission
    ) {
        return ResponseEntity.ok(
                permissionService.createPermission(permission)
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePermission(
            @PathVariable Long id
    ) {
        permissionService.deletePermission(id);
        return ResponseEntity.noContent().build();
    }
}
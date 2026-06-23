package com.edutrack.edutrack_backend.service;

import com.edutrack.edutrack_backend.entity.Permission;
import com.edutrack.edutrack_backend.repository.PermissionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PermissionService {

    @Autowired
    private PermissionRepository permissionRepository;

    public List<Permission> getAllPermissions() {
        return permissionRepository.findAll();
    }

    public Permission createPermission(Permission permission) {

        permissionRepository.findByPermissionName(
                permission.getPermissionName()
        ).ifPresent(existing -> {
            throw new RuntimeException(
                    "Permission already exists"
            );
        });

        return permissionRepository.save(permission);
    }

    public void deletePermission(Long id) {
        permissionRepository.deleteById(id);
    }
}
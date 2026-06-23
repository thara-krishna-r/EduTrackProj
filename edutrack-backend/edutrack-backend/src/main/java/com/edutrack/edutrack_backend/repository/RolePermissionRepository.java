package com.edutrack.edutrack_backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.edutrack.edutrack_backend.entity.Permission;
import com.edutrack.edutrack_backend.entity.Role;
import com.edutrack.edutrack_backend.entity.RolePermission;

@Repository
public interface RolePermissionRepository
        extends JpaRepository<RolePermission, Long> {

    List<RolePermission> findByRole_RoleId(Long roleId);

    boolean existsByRoleAndPermission(
            Role role,
            Permission permission
    );
}

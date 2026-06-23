package com.edutrack.edutrack_backend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.edutrack.edutrack_backend.entity.Permission;
import com.edutrack.edutrack_backend.entity.Role;
import com.edutrack.edutrack_backend.entity.RolePermission;
import com.edutrack.edutrack_backend.repository.PermissionRepository;
import com.edutrack.edutrack_backend.repository.RolePermissionRepository;
import com.edutrack.edutrack_backend.repository.RoleRepository;

@Service
public class RolePermissionService {
	@Autowired
	private RoleRepository roleRepository;

	@Autowired
	private PermissionRepository permissionRepository;

	@Autowired
	private RolePermissionRepository rolePermissionRepository;

	public void assignPermissionToRole(
	        Long roleId,
	        Long permissionId
	) {

	    Role role =
	            roleRepository.findById(roleId)
	                    .orElseThrow();

	    Permission permission =
	            permissionRepository.findById(permissionId)
	                    .orElseThrow();

	    if (!rolePermissionRepository
	            .existsByRoleAndPermission(
	                    role,
	                    permission
	            )) {

	        RolePermission rp =
	                new RolePermission();

	        rp.setRole(role);
	        rp.setPermission(permission);

	        rolePermissionRepository.save(rp);
	    }
	}
}

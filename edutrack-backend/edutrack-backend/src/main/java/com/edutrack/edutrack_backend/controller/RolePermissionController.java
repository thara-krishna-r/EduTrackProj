package com.edutrack.edutrack_backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.edutrack.edutrack_backend.service.PermissionService;
import com.edutrack.edutrack_backend.service.RolePermissionService;

@RestController
@RequestMapping("/role-permission")
@CrossOrigin(origins = "http://localhost:5173")
public class RolePermissionController {
	
	@Autowired
	RolePermissionService rolePermissionService;
	
	@PostMapping("/assign-role")
	public ResponseEntity<String> assignPermissionToRole(
	        @RequestParam Long roleId,
	        @RequestParam Long permissionId) {

	    rolePermissionService.assignPermissionToRole(
	            roleId,
	            permissionId
	    );

	    return ResponseEntity.ok("Permission assigned");
	}

}

package com.edutrack.edutrack_backend.aspect;

import com.edutrack.edutrack_backend.entity.User;
import com.edutrack.edutrack_backend.repository.UserRepository;
import com.edutrack.edutrack_backend.service.AuditLogService;
import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.annotation.AfterReturning;
import org.aspectj.lang.annotation.Aspect;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

@Aspect
@Component
public class AuditLogAspect {

    @Autowired
    private AuditLogService auditLogService;

    @Autowired
    private UserRepository userRepository;
    
    @AfterReturning(
    	    "execution(* com.edutrack.edutrack_backend.service.UserServiceImpl.updateUser(..))")
    	public void logUserUpdate(JoinPoint jp) {

    	    Long userId = (Long) jp.getArgs()[0];

    	    User user = userRepository.findById(userId).orElse(null);

    	    if(user != null){

    	        auditLogService.logChange(
    	                user,
    	                "UPDATE",
    	                "USER",
    	                user.getId(),
    	                "User details before update",
    	                "User details updated"
    	        );
    	    }
    	}
    
    @AfterReturning(
    	    "execution(* com.edutrack.edutrack_backend.service.UserServiceImpl.deleteUser(..))")
    	public void logUserDeletion(JoinPoint jp) {

    	    Long userId = (Long) jp.getArgs()[0];

    	    User user = userRepository.findById(userId).orElse(null);

    	    if(user != null){

    	        auditLogService.logChange(
    	                user,
    	                "DELETE",
    	                "USER",
    	                user.getId(),
    	                "ACTIVE",
    	                "INACTIVE"
    	        );
    	    }
    	}
    
    @AfterReturning(
    		 "execution(* com.edutrack.edutrack_backend.service.UserServiceImpl.assignRoleToUser(..))")
    		public void logRoleAssignment(JoinPoint jp) {

    		    Long userId = (Long) jp.getArgs()[0];

    		    User user = userRepository.findById(userId).orElse(null);

    		    if(user != null){

    		        auditLogService.logChange(
    		                user,
    		                "UPDATE",
    		                "ROLE",
    		                userId,
    		                "",
    		                "Role assigned"
    		        );
    		    }
    		}
}
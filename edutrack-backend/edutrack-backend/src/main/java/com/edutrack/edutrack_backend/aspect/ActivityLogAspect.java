package com.edutrack.edutrack_backend.aspect;

import com.edutrack.edutrack_backend.dto.LoginDto;
import com.edutrack.edutrack_backend.dto.UserDto;
import com.edutrack.edutrack_backend.entity.User;
import com.edutrack.edutrack_backend.repository.UserRepository;
import com.edutrack.edutrack_backend.service.ActivityLogService;

import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.annotation.AfterReturning;
import org.aspectj.lang.annotation.Aspect;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

@Component
@Aspect
public class ActivityLogAspect {
	 @Autowired
	    private ActivityLogService activityLogService;

	    @Autowired
	    private UserRepository userRepository;

	    @AfterReturning(
	            "execution(* com.edutrack.edutrack_backend.service.UserServiceImpl.loginUser(..))")
	    public void logLogin(JoinPoint joinPoint) {

	        LoginDto loginDto = (LoginDto) joinPoint.getArgs()[0];

	        User user = userRepository.findByEmail(loginDto.getEmail());

	        if(user != null){
	            activityLogService.logAction(
	                    user,
	                    "LOGIN",
	                    user.getId(),
	                    "User logged in",
	                    "SYSTEM"
	            );
	        }
	    }
	    
	    @AfterReturning(
	            "execution(* com.edutrack.edutrack_backend.service.UserServiceImpl.insertUser(..))")
	    public void logRegistration(JoinPoint joinPoint) {

	        UserDto userDto = (UserDto) joinPoint.getArgs()[0];

	        User user = userRepository.findByEmail(userDto.getEmail());

	        if(user != null){
	            activityLogService.logAction(
	                    user,
	                    "REGISTER",
	                    user.getId(),
	                    "New user registered",
	                    "SYSTEM"
	            );
	        }
	    }
	}



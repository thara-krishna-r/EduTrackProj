package com.edutrack.edutrack_backend.service;

import com.edutrack.edutrack_backend.entity.User;

import java.util.List;


public interface BaseUserService {
    public List<User> getAllUsers();
    public User getUserById(Long id);
//    Return Optional<User> if It’s normal for a User to sometimes not exist.
    public User updateUser(Long id,User user);
    public void deleteUser(Long id);
}

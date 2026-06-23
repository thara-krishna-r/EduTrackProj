package com.edutrack.edutrack_backend.repository;

import com.edutrack.edutrack_backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

/**
 * Repository interface for performing CRUD operations on the User entity.
 * Extends JpaRepository to provide built-in methods like save, findAll,
 * findById, delete, etc.
 *
 * Custom query methods can also be defined based on Spring Data JPA conventions.
 */
public interface UserRepository extends JpaRepository<User, Long> {

     /**
      * Finds a user by their email address.
      *
      * @param email - the email of the user to find
      * @return User entity if found, otherwise null
      */
     User findByEmail(String email);

     // Example: You can also define other custom methods like:
     // List<User> findByDepartment(String department);
     // User findByUsername(String username);
}

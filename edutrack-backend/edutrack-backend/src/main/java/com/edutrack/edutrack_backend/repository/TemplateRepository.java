package com.edutrack.edutrack_backend.repository;

import com.edutrack.edutrack_backend.entity.Template;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TemplateRepository extends JpaRepository<Template, Long> {
    // You can add custom query methods if needed, for example:
    // List<Template> findByTemplateNameContainingIgnoreCase(String name);
}

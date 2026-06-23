package com.edutrack.edutrack_backend.repository;

import com.edutrack.edutrack_backend.entity.ActivityLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ActivityLogRepository extends JpaRepository<ActivityLog, Long> {
    List<ActivityLog> findByUser_IdOrderByTimeStampDesc(Long userId);
}
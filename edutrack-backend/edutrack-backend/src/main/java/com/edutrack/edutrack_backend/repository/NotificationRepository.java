package com.edutrack.edutrack_backend.repository;

import com.edutrack.edutrack_backend.entity.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, Long> {
	List<Notification> findByUser_IdOrderByCreatedAtDesc(Long userId);

	List<Notification> findByUser_IdAndIsReadFalse(Long userId);

	List<Notification> findByUser_Id(Long studentId);
}

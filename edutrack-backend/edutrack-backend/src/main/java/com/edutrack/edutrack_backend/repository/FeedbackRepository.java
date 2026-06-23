package com.edutrack.edutrack_backend.repository;

import com.edutrack.edutrack_backend.entity.Feedback;
import com.edutrack.edutrack_backend.entity.Project;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.Collection;
import java.util.List;

@Repository
public interface FeedbackRepository extends JpaRepository<Feedback, Long> {

    // 🔹 Get all queries (parentQuery is NULL) for a given project


    // 🔹 Get all replies for a specific query
    List<Feedback> findByParentQuery(Feedback parentQuery);

    List<Feedback> findByProject_ProjectId(Long projectId);
    // ✅ For fetching only parent-level queries (student questions)
    List<Feedback> findByProjectAndParentQueryIsNull(Project project);

    // ✅ For fetching replies of a given query
    List<Feedback> findByParentQuery_FeedbackId(Long parentId);

    List<Feedback> findByProject_ProjectIdAndParentQueryIsNull(Long projectId);

    @Query("""
    		SELECT f
    		FROM Feedback f
    		WHERE f.parentQuery IS NULL
    		AND f.student IS NOT NULL
    		AND f.faculty IS NULL
    		""")
    		List<Feedback> findStudentQueries();
}

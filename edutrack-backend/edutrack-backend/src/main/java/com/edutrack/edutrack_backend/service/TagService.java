package com.edutrack.edutrack_backend.service;

import com.edutrack.edutrack_backend.entity.Tag;
import com.edutrack.edutrack_backend.repository.TagRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TagService {
    @Autowired
    TagRepository repo;
    public List<Tag> getAllTags() {
        List<Tag> tags= repo.findAll();
        System.out.println("Fetched tags from DB: " + tags);
        return  tags;
    }

    public Tag addTag(Tag tag) {
        return repo.save(tag);
    }
    public void deleteTag(Long id) {
        repo.deleteById(id);
    }

}

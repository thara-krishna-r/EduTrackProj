package com.edutrack.edutrack_backend.controller;

import com.edutrack.edutrack_backend.entity.Tag;
import com.edutrack.edutrack_backend.service.TagService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/tags")
@CrossOrigin(origins = "http://localhost:5173")
public class TagController {
    @Autowired
    TagService service;
    @GetMapping
    public List<Tag> getAllTags() {
        return service.getAllTags();
    }

    @PostMapping
    public Tag createTag(@RequestBody Tag tag) {
        return service.addTag(tag);
    }
    @DeleteMapping("/{id}")
    public void deleteTag(@PathVariable Long id) {
        service.deleteTag(id);
    }
}

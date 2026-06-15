package klu.Onboarding.controller;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import klu.Onboarding.model.Progress;
import klu.Onboarding.repository.ProgressRepository;
import klu.Onboarding.repository.UserRepository;
import klu.Onboarding.repository.TopicRepository;

@RestController
@RequestMapping("/progress")
@CrossOrigin
public class ProgressController {

    @Autowired private ProgressRepository progressRepo;
    @Autowired private UserRepository userRepo;
    @Autowired private TopicRepository topicRepo;

    @GetMapping
    public List<Progress> getAllProgress() {
        List<Progress> list = progressRepo.findAll();
        for (Progress p : list) {
            if (p.getUsername() == null && p.getUserId() != null) {
                userRepo.findById(p.getUserId()).ifPresent(u -> p.setUsername(u.getName()));
            }
            if (p.getCourseTitle() == null && p.getTopicId() != null) {
                topicRepo.findById(p.getTopicId()).ifPresent(t -> p.setCourseTitle(t.getTitle()));
            }
        }
        return list;
    }

    @PostMapping
    public ResponseEntity<Progress> saveProgress(@RequestBody Progress progress) {
        if (progress.getUserId() != null) {
            userRepo.findById(progress.getUserId()).ifPresent(u -> progress.setUsername(u.getName()));
        }
        if (progress.getTopicId() != null) {
            topicRepo.findById(progress.getTopicId()).ifPresent(t -> progress.setCourseTitle(t.getTitle()));
        }
        Progress saved = progressRepo.save(progress);
        return ResponseEntity.ok(saved);
    }
}
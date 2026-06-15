package klu.Onboarding.controller;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import klu.Onboarding.model.Topic;
import klu.Onboarding.model.SubTopic;
import klu.Onboarding.model.QuizQuestion;
import klu.Onboarding.model.TopicModule;
import klu.Onboarding.repository.TopicRepository;
import klu.Onboarding.repository.SubTopicRepository;
import klu.Onboarding.repository.QuizQuestionRepository;
import klu.Onboarding.repository.TopicModuleRepository;

@RestController
@RequestMapping("/topics")
@CrossOrigin(origins = "*")
public class TopicController {

    @Autowired private TopicRepository repo;
    @Autowired private SubTopicRepository subTopicRepo;
    @Autowired private QuizQuestionRepository quizRepo;
    @Autowired private TopicModuleRepository moduleRepo;

    @GetMapping
    public List<Topic> getTopics() { 
        return repo.findAll(); 
    }

    @PostMapping
    public Topic addTopic(@RequestBody Topic topic) { 
        return repo.save(topic); 
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteTopic(@PathVariable Long id) {
        if (!repo.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        repo.deleteById(id);
        return ResponseEntity.ok("Topic deleted successfully");
    }

    // SUBTOPICS
    @GetMapping("/{id}/subtopics")
    public List<SubTopic> getSubTopics(@PathVariable Long id) {
        return subTopicRepo.findByTopicId(id);
    }

    @PostMapping("/subtopics")
    public SubTopic addSubTopic(@RequestBody SubTopic subTopic) {
        return subTopicRepo.save(subTopic);
    }

    // QUIZZES
    @GetMapping("/{id}/quiz")
    public List<QuizQuestion> getQuiz(@PathVariable Long id) {
        return quizRepo.findByTopicId(id);
    }

    @PostMapping("/quiz")
    public QuizQuestion addQuizQuestion(@RequestBody QuizQuestion question) {
        return quizRepo.save(question);
    }

    // MODULE FILES
    @GetMapping("/{id}/modules")
    public List<TopicModule> getModules(@PathVariable Long id) {
        return moduleRepo.findByTopicId(id);
    }

    @PostMapping("/modules")
    public TopicModule addModule(@RequestBody TopicModule module) {
        return moduleRepo.save(module);
    }
}
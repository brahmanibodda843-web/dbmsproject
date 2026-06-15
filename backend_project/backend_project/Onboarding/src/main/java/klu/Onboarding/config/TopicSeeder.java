package klu.Onboarding.config;

import klu.Onboarding.model.Topic;
import klu.Onboarding.repository.TopicRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class TopicSeeder implements CommandLineRunner {

    private final TopicRepository repo;

    public TopicSeeder(TopicRepository repo) {
        this.repo = repo;
    }

    @Override
    public void run(String... args) {

        if (repo.count() == 0) {

            repo.saveAll(List.of(
                new Topic(null, "HTML", "Web structure"),
                new Topic(null, "CSS", "Styling"),
                new Topic(null, "JavaScript", "Logic"),
                new Topic(null, "React", "Frontend UI"),
                new Topic(null, "Spring Boot", "Backend"),
                new Topic(null, "PostgreSQL", "Database"),
                new Topic(null, "REST APIs", "Communication"),
                new Topic(null, "Git", "Version control"),
                new Topic(null, "DSA", "Problem solving")
            ));

            System.out.println(" Topics Auto-Inserted");
        }
    }
}

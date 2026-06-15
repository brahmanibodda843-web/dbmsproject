package klu.Onboarding.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import klu.Onboarding.model.TopicModule;
import java.util.List;

public interface TopicModuleRepository extends JpaRepository<TopicModule, Long> {
    List<TopicModule> findByTopicId(Long topicId);
}
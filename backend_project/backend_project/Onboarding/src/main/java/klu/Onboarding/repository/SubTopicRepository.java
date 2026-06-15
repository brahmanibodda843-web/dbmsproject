package klu.Onboarding.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import klu.Onboarding.model.SubTopic;
import java.util.List;

public interface SubTopicRepository extends JpaRepository<SubTopic, Long> {
    List<SubTopic> findByTopicId(Long topicId);
}
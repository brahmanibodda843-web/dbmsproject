package klu.Onboarding.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import klu.Onboarding.model.Topic;

public interface TopicRepository extends JpaRepository<Topic, Long> {
}
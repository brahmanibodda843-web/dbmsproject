package klu.Onboarding.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import klu.Onboarding.model.QuizQuestion;
import java.util.List;

public interface QuizQuestionRepository extends JpaRepository<QuizQuestion, Long> {
    List<QuizQuestion> findByTopicId(Long topicId);
}
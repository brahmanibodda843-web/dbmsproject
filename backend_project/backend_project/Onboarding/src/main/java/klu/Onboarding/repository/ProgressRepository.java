package klu.Onboarding.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import klu.Onboarding.model.Progress;

public interface ProgressRepository extends JpaRepository<Progress, Long> {
}
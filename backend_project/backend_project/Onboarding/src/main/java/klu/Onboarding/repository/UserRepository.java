package klu.Onboarding.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import klu.Onboarding.model.User;

public interface UserRepository extends JpaRepository<User, Long> {
	
	User findByEmail(String email);
}
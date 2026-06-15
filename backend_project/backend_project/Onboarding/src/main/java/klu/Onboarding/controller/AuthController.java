package klu.Onboarding.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import klu.Onboarding.model.User;
import klu.Onboarding.repository.UserRepository;
import klu.Onboarding.service.JwtUtil;

@RestController
@RequestMapping("/users") // Changed from /auth to match your frontend API request
@CrossOrigin // Allows your React app running on port 5173 to talk to this backend
public class AuthController {

    @Autowired
    private UserRepository repo;

    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User user) {
        // 1. Look up the user by email
        User dbUser = repo.findByEmail(user.getEmail());

        // 2. Validate user exists and passwords match
        if (dbUser != null && dbUser.getPassword().equals(user.getPassword())) {
            
            // 3. Generate JWT token
            String token = jwtUtil.generateToken(dbUser.getEmail());
            
            // Return HTTP 200 OK along with the token
            return ResponseEntity.ok(token);
        }

        // 4. Return HTTP 401 Unauthorized if authentication fails
        // This will cleanly trigger the catch block in your React Axios call
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Authentication operation failed.");
    }
}
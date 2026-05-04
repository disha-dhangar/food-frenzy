
package com.foodapp.backend.controllers;

import com.foodapp.backend.services.UserService;
import com.foodapp.backend.entities.User;
import com.foodapp.backend.repositories.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {

    private final UserRepository userRepository;
    private final UserService userService;

    public UserController(UserRepository userRepository, UserService userService) {
        this.userRepository = userRepository;
        this.userService = userService;
    }

    // POST /api/users/signup
    // expects JSON body: { "name": "...", "email": "...", "password": "..." }
    // returns the created user (without password) or an error string
    @PostMapping("/signup")
    public ResponseEntity<Object> signup(@RequestBody User user) {
        if (user.getName() == null || user.getEmail() == null || user.getPassword() == null) {
            return ResponseEntity.badRequest().body("Name, email, and password are required.");
        }

        // registerUser handles duplicate check + BCrypt hashing
        boolean success = userService.registerUser(user.getName(), user.getEmail(), user.getPassword());

        if (!success) {
            return ResponseEntity.badRequest().body("Email already exists");
        }

        // fetch the newly created user so we can return it
        User saved = userRepository.findByEmail(user.getEmail());
        saved.setPassword(null); // never send the hashed password back to the frontend
        return ResponseEntity.ok(saved);
    }

    // POST /api/users/login
    // expects JSON body: { "email": "...", "password": "..." }
    // returns the user (without password) or an error string
    @PostMapping("/login")
    public ResponseEntity<Object> login(@RequestBody User loginUser) {
        // authenticate uses BCrypt to verify the password against the stored hash
        boolean authenticated = userService.authenticate(loginUser.getEmail(), loginUser.getPassword());

        if (!authenticated) {
            return ResponseEntity.status(401).body("Invalid email or password");
        }

        User user = userRepository.findByEmail(loginUser.getEmail());
        user.setPassword(null); // never send the hashed password back to the frontend
        return ResponseEntity.ok(user);
    }
}

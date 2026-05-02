package com.foodapp.backend.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.foodapp.backend.services.UserService;

@RestController
@RequestMapping("/register")
public class RegisterController {

    private final UserService userService;

    @Autowired
    public RegisterController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping
    public ResponseEntity<String> register(
            @RequestParam String name,
            @RequestParam String email,
            @RequestParam String password,
            @RequestParam String confirmPassword
    ) {
        if (name == null || name.trim().isEmpty()) {
            return ResponseEntity.badRequest().body("Name is required.");
        }

        if (email == null || email.trim().isEmpty()) {
            return ResponseEntity.badRequest().body("Email is required.");
        }

        if (password == null || password.trim().length() < 3) {
            return ResponseEntity.badRequest().body("Password must be at least 3 characters.");
        }

        if (!password.equals(confirmPassword)) {
            return ResponseEntity.badRequest().body("Passwords do not match.");
        }

        boolean success = userService.registerUser(name, email, password);

        if (success) {
            return ResponseEntity.ok("Registration successful.");
        } else {
            return ResponseEntity.badRequest().body("Email already exists.");
        }
    }
}
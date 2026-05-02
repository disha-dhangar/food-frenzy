package com.foodapp.backend.controllers;

import com.foodapp.backend.entities.User;
import com.foodapp.backend.repositories.UserRepository;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {

    private final UserRepository userRepository;

    public UserController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @PostMapping("/signup")
    public Object signup(@Valid @RequestBody User user) {
        if (userRepository.existsByEmail(user.getEmail()))
            return "Email already exists";
        return userRepository.save(user);
    }

    @PostMapping("/login")
    public Object login(@RequestBody User loginUser) {
        User user = userRepository.findByEmail(loginUser.getEmail());
        if (user == null || !user.getPassword().equals(loginUser.getPassword()))
            return "Invalid email or password";
        return user;
    }
}

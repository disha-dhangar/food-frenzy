package com.foodapp.backend.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    private final JdbcTemplate jdbcTemplate;
    private final PasswordEncoder passwordEncoder;

    @Autowired
    public UserService(JdbcTemplate jdbcTemplate, PasswordEncoder passwordEncoder) {
        this.jdbcTemplate = jdbcTemplate;
        this.passwordEncoder = passwordEncoder;
    }

    public boolean registerUser(String name, String email, String password) {
        Integer count = jdbcTemplate.queryForObject(
            "SELECT COUNT(*) FROM users WHERE email = ?",
            Integer.class,
            email
        );

        if (count != null && count > 0) {
            return false;
        }

        String hashedPassword = passwordEncoder.encode(password);

        int rows = jdbcTemplate.update(
            "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
            name,
            email,
            hashedPassword
        );

        return rows > 0;
    }

    public boolean authenticate(String email, String password) {
        String storedHash;

        try {
            storedHash = jdbcTemplate.queryForObject(
                "SELECT password FROM users WHERE email = ?",
                String.class,
                email
            );
        } catch (Exception e) {
            return false;
        }

        if (storedHash == null) {
            return false;
        }

        return passwordEncoder.matches(password, storedHash);
    }
}
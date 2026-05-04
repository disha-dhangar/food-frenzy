package com.foodapp.backend.services;

import java.sql.PreparedStatement;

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
        // check for duplicate email
        String checkSql = "SELECT COUNT(*) FROM users WHERE email = ?";
        Integer count = jdbcTemplate.query(
            connection -> {
                PreparedStatement ps = connection.prepareStatement(checkSql);
                ps.setString(1, email);
                return ps;
            },
            rs -> {
                if (rs.next()) return rs.getInt(1);
                return 0;
            }
        );

        if (count != null && count > 0) {
            return false;
        }

        // insert new user 
        String insertSql = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";
        String hashedPassword = passwordEncoder.encode(password);

        int rows = jdbcTemplate.update(connection -> {
            PreparedStatement ps = connection.prepareStatement(insertSql);
            ps.setString(1, name);
            ps.setString(2, email);
            ps.setString(3, hashedPassword);
            return ps;
        });

        return rows > 0;
    }

    public boolean authenticate(String email, String password) {
        String querySql = "SELECT password FROM users WHERE email = ?";
        
        try {
            // authenticate user
            String storedHash = jdbcTemplate.query(
                connection -> {
                    PreparedStatement ps = connection.prepareStatement(querySql);
                    ps.setString(1, email);
                    return ps;
                },
                rs -> {
                    if (rs.next()) return rs.getString("password");
                    return null;
                }
            );

            if (storedHash == null) {
                return false;
            }

            return passwordEncoder.matches(password, storedHash);
            
        } catch (Exception e) {
            // handle cases where user is not found or DB issues occur
            return false;
        }
    }
}
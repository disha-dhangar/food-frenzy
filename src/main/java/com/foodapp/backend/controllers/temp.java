package com.foodapp.backend.controllers;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class temp {

    @GetMapping("/")
    public String home() {
        return "Hello there :D";
    }
}
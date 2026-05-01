package com.foodapp.backend.controllers;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class temp {

    @GetMapping("/api/hello")
    public String hello() {
        return "Hello there :D";
    }
}
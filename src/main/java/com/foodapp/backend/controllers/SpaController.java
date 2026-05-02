package com.foodapp.backend.controllers;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

// SpaController.java — serves index.html for all React Router page routes
// Works with: src/main/resources/static/index.html (built by Vite)
//
// React uses client-side routing, so when someone visits /login or /recipe/rec-001
// directly, Spring Boot would normally return a 404. This controller intercepts
// those routes and returns index.html so React Router can take over.
//
// Static assets (/assets/*.js, /assets/*.css) are NOT listed here — Spring Boot
// serves those automatically from src/main/resources/static/.
@Controller
public class SpaController {

    @GetMapping({
        "/",
        "/recipe/{id}",
        "/login",
        "/signup",
        "/saved",
        "/shopping",
        "/notes/{id}",
        "/profile"
    })
    public String forward() {
        // Forward to the built index.html in the static folder
        return "forward:/index.html";
    }
}

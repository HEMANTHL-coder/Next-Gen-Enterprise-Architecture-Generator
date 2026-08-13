package com.autoarch.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
import java.util.List;

@RestController
@RequestMapping("/api/v1/architecture")
@CrossOrigin(origins = "*")
public class ArchitectureController {

    @PostMapping("/generate")
    public ResponseEntity<Map<String, Object>> generateArchitecture(@RequestBody Map<String, String> payload) {
        String prompt = payload.getOrDefault("prompt", "E-commerce Microservices");
        
        Map<String, Object> response = Map.of(
            "status", "SUCCESS",
            "title", "Enterprise System Architecture for: " + prompt,
            "prompt", prompt,
            "complexityScore", 82,
            "securityScore", 94,
            "estimatedCostUSD", 350,
            "services", List.of(
                Map.of("id", "auth", "name", "Auth & JWT Service", "technology", "Spring Security", "port", 8081),
                Map.of("id", "gateway", "name", "Spring Cloud API Gateway", "technology", "Spring WebFlux", "port", 8080),
                Map.of("id", "db", "name", "PostgreSQL Database", "technology", "PostgreSQL 16", "port", 5432)
            )
        );

        return ResponseEntity.ok(response);
    }

    @GetMapping("/templates")
    public ResponseEntity<List<Map<String, String>>> getTemplates() {
        return ResponseEntity.ok(List.of(
            Map.of("id", "ecomm", "title", "E-Commerce Microservices"),
            Map.of("id", "fintech", "title", "FinTech Payment Gateway"),
            Map.of("id", "chat", "title", "Real-Time WebSocket Chat Engine")
        ));
    }
}

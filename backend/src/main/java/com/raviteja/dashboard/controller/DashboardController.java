package com.raviteja.dashboard.controller;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class DashboardController {

    @GetMapping("/stats")
    public Map<String, Object> getStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalUsers", 1240);
        stats.put("growth", 12.5);
        stats.put("totalRevenue", 85600);
        stats.put("totalOrders", 342);
        return stats;
    }

    @GetMapping("/orders")
    public List<Map<String, Object>> getOrders() {
        List<Map<String, Object>> orders = new ArrayList<>();
        orders.add(Map.of("id", 1, "customer", "Ravi Teja", "amount", 250, "status", "Paid"));
        orders.add(Map.of("id", 2, "customer", "Sai", "amount", 120, "status", "Pending"));
        orders.add(Map.of("id", 3, "customer", "Krishna", "amount", 550, "status", "Paid"));
        orders.add(Map.of("id", 4, "customer", "Arjun", "amount", 300, "status", "Shipped"));
        return orders;
    }

    @GetMapping("/users")
    public List<Map<String, Object>> getUsers() {
        List<Map<String, Object>> users = new ArrayList<>();
        users.add(Map.of("id", 1, "name", "Ravi Teja", "email", "ravi@gmail.com"));
        users.add(Map.of("id", 2, "name", "Teja", "email", "teja@gmail.com"));
        return users;
    }
}
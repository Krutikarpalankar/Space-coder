
package com.spacecoder.coding.controller;

import jakarta.servlet.http.HttpServletRequest;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.spacecoder.coding.dto.DashboardResponseDTO;
import com.spacecoder.coding.security.JwtService;
import com.spacecoder.coding.service.DashboardService;

@RestController
@RequestMapping("/api/coding/dashboard")
public class DashboardController {

    @Autowired
    private DashboardService dashboardService;

    @Autowired
    private JwtService jwtService;

    @GetMapping
    public DashboardResponseDTO getDashboardStats(
            HttpServletRequest request) {

        String token = request.getHeader("Authorization").substring(7);

        Long userId = jwtService.extractUserId(token);

        return dashboardService.getDashboardStats(userId);
    }
}


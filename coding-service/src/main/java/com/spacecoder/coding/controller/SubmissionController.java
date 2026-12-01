package com.spacecoder.coding.controller;

import java.util.List;
import jakarta.servlet.http.HttpServletRequest;
import com.spacecoder.coding.security.JwtService;

import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.spacecoder.coding.dto.SubmissionRequestDTO;
import com.spacecoder.coding.dto.SubmissionResponseDTO;
import com.spacecoder.coding.service.SubmissionService;
import jakarta.validation.Valid;
import jakarta.servlet.http.HttpServletRequest;
import com.spacecoder.coding.security.JwtService;
@RestController
@RequestMapping("/api/coding/submissions")
//@CrossOrigin(origins = "http://localhost:5173")
public class SubmissionController {

    @Autowired
    SubmissionService sservice;
    @Autowired
    private JwtService jwtService;
   

//    @PostMapping("/add")
//    public SubmissionResponseDTO saveSubmission(
//          @Valid  @RequestBody SubmissionRequestDTO dto) {
//
//        return sservice.saveSubmission(dto);
//    }
    @PostMapping("/add")
    public SubmissionResponseDTO saveSubmission(
            @Valid @RequestBody SubmissionRequestDTO dto,
            HttpServletRequest request) {

        String authHeader = request.getHeader("Authorization");

        String token = authHeader.substring(7);

        Long userId = jwtService.extractUserId(token);

        dto.setUserId(userId);

        return sservice.saveSubmission(dto);
    }

//    @GetMapping
//    public List<SubmissionResponseDTO> getAllSubmissions() {
//
//        return sservice.getAllSubmissions();
//    }
    @GetMapping
    public List<SubmissionResponseDTO> getAllSubmissions(
            HttpServletRequest request) {

        String token = request.getHeader("Authorization").substring(7);

        Long userId = jwtService.extractUserId(token);

        return sservice.getAllSubmissions(userId);
    }

//    @GetMapping("/{id}")
//    public SubmissionResponseDTO getSubmissionById(
//            @PathVariable Long id) {
//
//        return sservice.getSubmission(id);
//    }
    @GetMapping("/{id}")
    public SubmissionResponseDTO getSubmissionById(
            @PathVariable Long id,
            HttpServletRequest request) {

        String token = request.getHeader("Authorization").substring(7);

        Long userId = jwtService.extractUserId(token);

        return sservice.getSubmission(id, userId);
    }

//    @DeleteMapping("/{id}")
//    public String deleteSubmission(@PathVariable Long id) {
//        sservice.deleteSubmission(id);
//        return "Submission deleted successfully";
//    }
    @DeleteMapping("/{id}")
    public String deleteSubmission(
            @PathVariable Long id,
            HttpServletRequest request) {

        String token = request.getHeader("Authorization").substring(7);

        Long userId = jwtService.extractUserId(token);

        sservice.deleteSubmission(id, userId);

        return "Submission deleted successfully";
    }
    
}

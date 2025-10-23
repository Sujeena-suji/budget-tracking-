package com.finance.app.controller;

import com.finance.app.dto.FinancialSummaryDTO;
import com.finance.app.service.FinancialSummaryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/financial-summary")
@CrossOrigin(origins = "*")
public class FinancialSummaryController {
    
    @Autowired
    private FinancialSummaryService financialSummaryService;
    
    @GetMapping
    public ResponseEntity<FinancialSummaryDTO> getFinancialSummary(Authentication authentication) {
        Long userId = getCurrentUserId(authentication);
        FinancialSummaryDTO summary = financialSummaryService.getFinancialSummary(userId);
        return ResponseEntity.ok(summary);
    }
    
    private Long getCurrentUserId(Authentication authentication) {
        // In a real application, you would get the user ID from the JWT token
        // For now, we'll use a default user ID
        return 1L;
    }
}

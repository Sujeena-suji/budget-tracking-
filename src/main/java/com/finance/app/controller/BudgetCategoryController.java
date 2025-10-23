package com.finance.app.controller;

import com.finance.app.dto.BudgetCategoryDTO;
import com.finance.app.entity.BudgetCategory;
import com.finance.app.service.BudgetCategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/budget-categories")
@CrossOrigin(origins = "*")
public class BudgetCategoryController {
    
    @Autowired
    private BudgetCategoryService budgetCategoryService;
    
    @PostMapping
    public ResponseEntity<?> createBudgetCategory(@RequestBody BudgetCategoryDTO budgetCategoryDTO, Authentication authentication) {
        try {
            Long userId = getCurrentUserId(authentication);
            BudgetCategory budgetCategory = budgetCategoryService.createBudgetCategory(userId, budgetCategoryDTO);
            return ResponseEntity.ok(budgetCategory);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    @GetMapping
    public ResponseEntity<List<BudgetCategory>> getBudgetCategories(Authentication authentication) {
        Long userId = getCurrentUserId(authentication);
        List<BudgetCategory> budgetCategories = budgetCategoryService.getBudgetCategoriesByUserId(userId);
        return ResponseEntity.ok(budgetCategories);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<?> getBudgetCategory(@PathVariable Long id, Authentication authentication) {
        try {
            Long userId = getCurrentUserId(authentication);
            return budgetCategoryService.getBudgetCategoryById(id)
                .map(budgetCategory -> ResponseEntity.ok(budgetCategory))
                .orElse(ResponseEntity.notFound().build());
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<?> updateBudgetCategory(@PathVariable Long id, @RequestBody BudgetCategoryDTO budgetCategoryDTO, Authentication authentication) {
        try {
            Long userId = getCurrentUserId(authentication);
            BudgetCategory budgetCategory = budgetCategoryService.updateBudgetCategory(id, budgetCategoryDTO);
            return ResponseEntity.ok(budgetCategory);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteBudgetCategory(@PathVariable Long id, Authentication authentication) {
        try {
            Long userId = getCurrentUserId(authentication);
            budgetCategoryService.deleteBudgetCategory(id);
            return ResponseEntity.ok(Map.of("message", "Budget category deleted successfully"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    private Long getCurrentUserId(Authentication authentication) {
        // In a real application, you would get the user ID from the JWT token
        // For now, we'll use a default user ID
        return 1L;
    }
}

package com.finance.app.service;

import com.finance.app.dto.BudgetCategoryDTO;
import com.finance.app.entity.BudgetCategory;
import com.finance.app.entity.User;
import com.finance.app.repository.BudgetCategoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class BudgetCategoryService {
    
    @Autowired
    private BudgetCategoryRepository budgetCategoryRepository;
    
    public BudgetCategory createBudgetCategory(Long userId, BudgetCategoryDTO budgetCategoryDTO) {
        User user = new User();
        user.setId(userId);
        
        BudgetCategory budgetCategory = new BudgetCategory();
        budgetCategory.setUser(user);
        budgetCategory.setCategoryName(budgetCategoryDTO.getCategoryName());
        budgetCategory.setBudgetLimit(budgetCategoryDTO.getBudgetLimit());
        
        return budgetCategoryRepository.save(budgetCategory);
    }
    
    public List<BudgetCategory> getBudgetCategoriesByUserId(Long userId) {
        return budgetCategoryRepository.findByUserId(userId);
    }
    
    public Optional<BudgetCategory> getBudgetCategoryById(Long id) {
        return budgetCategoryRepository.findById(id);
    }
    
    public BudgetCategory updateBudgetCategory(Long id, BudgetCategoryDTO budgetCategoryDTO) {
        Optional<BudgetCategory> optionalBudgetCategory = budgetCategoryRepository.findById(id);
        if (optionalBudgetCategory.isPresent()) {
            BudgetCategory budgetCategory = optionalBudgetCategory.get();
            budgetCategory.setCategoryName(budgetCategoryDTO.getCategoryName());
            budgetCategory.setBudgetLimit(budgetCategoryDTO.getBudgetLimit());
            return budgetCategoryRepository.save(budgetCategory);
        }
        throw new RuntimeException("Budget category not found");
    }
    
    public void deleteBudgetCategory(Long id) {
        if (budgetCategoryRepository.existsById(id)) {
            budgetCategoryRepository.deleteById(id);
        } else {
            throw new RuntimeException("Budget category not found");
        }
    }
}

package com.finance.app.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;

public class BudgetCategoryDTO {
    
    private Long id;
    
    @NotBlank
    private String categoryName;
    
    @NotNull
    @DecimalMin(value = "0.01", message = "Budget limit must be greater than 0")
    private BigDecimal budgetLimit;
    
    // Constructors
    public BudgetCategoryDTO() {}
    
    public BudgetCategoryDTO(String categoryName, BigDecimal budgetLimit) {
        this.categoryName = categoryName;
        this.budgetLimit = budgetLimit;
    }
    
    // Getters and Setters
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
    public String getCategoryName() {
        return categoryName;
    }
    
    public void setCategoryName(String categoryName) {
        this.categoryName = categoryName;
    }
    
    public BigDecimal getBudgetLimit() {
        return budgetLimit;
    }
    
    public void setBudgetLimit(BigDecimal budgetLimit) {
        this.budgetLimit = budgetLimit;
    }
}

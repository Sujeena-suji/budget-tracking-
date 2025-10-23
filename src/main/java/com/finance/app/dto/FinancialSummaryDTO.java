package com.finance.app.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class FinancialSummaryDTO {
    
    private BigDecimal totalIncome;
    private BigDecimal totalExpenses;
    private BigDecimal netBalance;
    private LocalDateTime lastUpdated;
    
    // Constructors
    public FinancialSummaryDTO() {}
    
    public FinancialSummaryDTO(BigDecimal totalIncome, BigDecimal totalExpenses, BigDecimal netBalance, LocalDateTime lastUpdated) {
        this.totalIncome = totalIncome;
        this.totalExpenses = totalExpenses;
        this.netBalance = netBalance;
        this.lastUpdated = lastUpdated;
    }
    
    // Getters and Setters
    public BigDecimal getTotalIncome() {
        return totalIncome;
    }
    
    public void setTotalIncome(BigDecimal totalIncome) {
        this.totalIncome = totalIncome;
    }
    
    public BigDecimal getTotalExpenses() {
        return totalExpenses;
    }
    
    public void setTotalExpenses(BigDecimal totalExpenses) {
        this.totalExpenses = totalExpenses;
    }
    
    public BigDecimal getNetBalance() {
        return netBalance;
    }
    
    public void setNetBalance(BigDecimal netBalance) {
        this.netBalance = netBalance;
    }
    
    public LocalDateTime getLastUpdated() {
        return lastUpdated;
    }
    
    public void setLastUpdated(LocalDateTime lastUpdated) {
        this.lastUpdated = lastUpdated;
    }
}

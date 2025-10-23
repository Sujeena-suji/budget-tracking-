package com.finance.app.service;

import com.finance.app.dto.FinancialSummaryDTO;
import com.finance.app.entity.FinancialSummary;
import com.finance.app.repository.FinancialSummaryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class FinancialSummaryService {
    
    @Autowired
    private FinancialSummaryRepository financialSummaryRepository;
    
    public FinancialSummaryDTO getFinancialSummary(Long userId) {
        Optional<FinancialSummary> optionalSummary = financialSummaryRepository.findByUserId(userId);
        
        if (optionalSummary.isPresent()) {
            FinancialSummary summary = optionalSummary.get();
            return new FinancialSummaryDTO(
                summary.getTotalIncome(),
                summary.getTotalExpenses(),
                summary.getNetBalance(),
                summary.getLastUpdated()
            );
        }
        
        // Return empty summary if no data exists
        return new FinancialSummaryDTO(
            java.math.BigDecimal.ZERO,
            java.math.BigDecimal.ZERO,
            java.math.BigDecimal.ZERO,
            java.time.LocalDateTime.now()
        );
    }
}

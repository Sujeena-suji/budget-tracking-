package com.finance.app.service;

import com.finance.app.dto.TransactionDTO;
import com.finance.app.entity.Transaction;
import com.finance.app.entity.User;
import com.finance.app.repository.TransactionRepository;
import com.finance.app.repository.FinancialSummaryRepository;
import com.finance.app.entity.FinancialSummary;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class TransactionService {
    
    @Autowired
    private TransactionRepository transactionRepository;
    
    @Autowired
    private FinancialSummaryRepository financialSummaryRepository;
    
    @Transactional
    public Transaction createTransaction(Long userId, TransactionDTO transactionDTO) {
        User user = new User();
        user.setId(userId);
        
        Transaction transaction = new Transaction();
        transaction.setUser(user);
        transaction.setAmount(transactionDTO.getAmount());
        transaction.setCategory(transactionDTO.getCategory());
        transaction.setType(transactionDTO.getType());
        transaction.setDescription(transactionDTO.getDescription());
        transaction.setDate(transactionDTO.getDate() != null ? transactionDTO.getDate() : LocalDateTime.now());
        
        Transaction savedTransaction = transactionRepository.save(transaction);
        updateFinancialSummary(userId);
        
        return savedTransaction;
    }
    
    public List<Transaction> getTransactionsByUserId(Long userId) {
        return transactionRepository.findByUserIdOrderByDateDesc(userId);
    }
    
    public List<Transaction> getRecentTransactions(Long userId, int limit) {
        List<Transaction> transactions = transactionRepository.findRecentTransactionsByUserId(userId);
        return transactions.stream().limit(limit).toList();
    }
    
    public Optional<Transaction> getTransactionById(Long id) {
        return transactionRepository.findById(id);
    }
    
    @Transactional
    public Transaction updateTransaction(Long id, TransactionDTO transactionDTO) {
        Optional<Transaction> optionalTransaction = transactionRepository.findById(id);
        if (optionalTransaction.isPresent()) {
            Transaction transaction = optionalTransaction.get();
            transaction.setAmount(transactionDTO.getAmount());
            transaction.setCategory(transactionDTO.getCategory());
            transaction.setType(transactionDTO.getType());
            transaction.setDescription(transactionDTO.getDescription());
            
            Transaction updatedTransaction = transactionRepository.save(transaction);
            updateFinancialSummary(transaction.getUser().getId());
            return updatedTransaction;
        }
        throw new RuntimeException("Transaction not found");
    }
    
    @Transactional
    public void deleteTransaction(Long id) {
        Optional<Transaction> optionalTransaction = transactionRepository.findById(id);
        if (optionalTransaction.isPresent()) {
            Long userId = optionalTransaction.get().getUser().getId();
            transactionRepository.deleteById(id);
            updateFinancialSummary(userId);
        } else {
            throw new RuntimeException("Transaction not found");
        }
    }
    
    public BigDecimal getTotalIncome(Long userId) {
        Double total = transactionRepository.sumAmountByUserIdAndType(userId, Transaction.TransactionType.INCOME);
        return total != null ? BigDecimal.valueOf(total) : BigDecimal.ZERO;
    }
    
    public BigDecimal getTotalExpenses(Long userId) {
        Double total = transactionRepository.sumAmountByUserIdAndType(userId, Transaction.TransactionType.EXPENSE);
        return total != null ? BigDecimal.valueOf(total) : BigDecimal.ZERO;
    }
    
    private void updateFinancialSummary(Long userId) {
        BigDecimal totalIncome = getTotalIncome(userId);
        BigDecimal totalExpenses = getTotalExpenses(userId);
        
        Optional<FinancialSummary> optionalSummary = financialSummaryRepository.findByUserId(userId);
        FinancialSummary summary;
        
        if (optionalSummary.isPresent()) {
            summary = optionalSummary.get();
            summary.updateSummary(totalIncome, totalExpenses);
        } else {
            User user = new User();
            user.setId(userId);
            summary = new FinancialSummary(user, totalIncome, totalExpenses);
        }
        
        financialSummaryRepository.save(summary);
    }
}

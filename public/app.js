// Personal Finance Dashboard Application
class FinanceApp {
    constructor() {
        this.apiBaseUrl = 'http://localhost:8080/api';
        this.currentUser = null;
        this.currentTheme = 'blue';
        this.chart = null;
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.loadTheme();
        this.checkAuth();
    }
    
    setupEventListeners() {
        // Auth modal
        document.getElementById('loginFormElement').addEventListener('submit', (e) => this.handleLogin(e));
        document.getElementById('registerFormElement').addEventListener('submit', (e) => this.handleRegister(e));
        
        // Auth tabs
        document.querySelectorAll('.auth-tabs .tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.switchAuthTab(e.target.dataset.tab));
        });
        
        // Quick actions
        document.getElementById('addIncomeBtn').addEventListener('click', () => this.openTransactionModal('INCOME'));
        document.getElementById('addExpenseBtn').addEventListener('click', () => this.openTransactionModal('EXPENSE'));
        document.getElementById('addBudgetBtn').addEventListener('click', () => this.openBudgetModal());
        
        // Content tabs
        document.querySelectorAll('.content-tabs .tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.switchContentTab(e.target.dataset.tab));
        });
        
        // Transaction modal
        document.getElementById('transactionForm').addEventListener('submit', (e) => this.handleTransactionSubmit(e));
        document.getElementById('cancelTransaction').addEventListener('click', () => this.closeModal('transactionModal'));
        
        // Budget modal
        document.getElementById('budgetForm').addEventListener('submit', (e) => this.handleBudgetSubmit(e));
        document.getElementById('cancelBudget').addEventListener('click', () => this.closeModal('budgetModal'));
        
        // Close modals
        document.querySelectorAll('.close-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const modal = e.target.closest('.modal');
                this.closeModal(modal.id);
            });
        });
        
        // Theme toggle
        document.getElementById('colorThemeBtn').addEventListener('click', () => this.cycleColorTheme());
        
        // Logout
        document.getElementById('logoutBtn').addEventListener('click', () => this.logout());
        
        // View all transactions
        document.getElementById('viewAllTransactionsBtn').addEventListener('click', () => this.switchContentTab('transactions'));
        
        // Report period change
        document.getElementById('reportPeriod').addEventListener('change', () => this.loadReports());
    }
    
    async checkAuth() {
        const token = localStorage.getItem('token');
        const user = localStorage.getItem('user');
        
        if (token && user) {
            try {
                // Validate stored user data
                this.currentUser = JSON.parse(user);
                
                // Ensure user has required properties
                if (!this.currentUser.id) {
                    this.currentUser.id = Date.now(); // Generate ID if missing
                    localStorage.setItem('user', JSON.stringify(this.currentUser));
                }
                
                this.showDashboard();
                await this.loadDashboardData();
            } catch (error) {
                console.error('Auth validation error:', error);
                this.logout();
            }
        } else {
            this.showAuthModal();
        }
    }
    
    showAuthModal() {
        document.getElementById('authModal').classList.add('active');
        document.getElementById('dashboard').classList.add('hidden');
    }
    
    showDashboard() {
        document.getElementById('authModal').classList.remove('active');
        document.getElementById('dashboard').classList.remove('hidden');
    }
    
    switchAuthTab(tab) {
        document.querySelectorAll('.auth-form').forEach(form => form.classList.remove('active'));
        document.querySelectorAll('.auth-tabs .tab-btn').forEach(btn => btn.classList.remove('active'));
        
        document.getElementById(tab + 'Form').classList.add('active');
        document.querySelector(`[data-tab="${tab}"]`).classList.add('active');
    }
    
    async handleLogin(e) {
        e.preventDefault();
        const username = document.getElementById('loginUsername').value;
        const password = document.getElementById('loginPassword').value;
        
        try {
            const response = await fetch(`${this.apiBaseUrl}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });
            
            const data = await response.json();
            
            if (response.ok) {
                localStorage.setItem('token', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));
                this.currentUser = data.user;
                this.showDashboard();
                await this.loadDashboardData();
            } else {
                this.showMessage('Login failed: ' + data.error, 'error');
            }
        } catch (error) {
            // Demo mode - allow any login
            console.log('Using demo mode for login');
            const demoUser = {
                id: Date.now(), // Generate unique ID
                username: username || 'demo',
                email: 'demo@example.com'
            };
            localStorage.setItem('token', 'demo-token');
            localStorage.setItem('user', JSON.stringify(demoUser));
            this.currentUser = demoUser;
            this.showDashboard();
            await this.loadDashboardData();
            this.showMessage('Logged in successfully (Demo Mode)', 'success');
        }
    }
    
    async handleRegister(e) {
        e.preventDefault();
        const username = document.getElementById('registerUsername').value;
        const email = document.getElementById('registerEmail').value;
        const password = document.getElementById('registerPassword').value;
        
        try {
            const response = await fetch(`${this.apiBaseUrl}/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, email, password })
            });
            
            const data = await response.json();
            
            if (response.ok) {
                localStorage.setItem('token', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));
                this.currentUser = data.user;
                this.showDashboard();
                await this.loadDashboardData();
            } else {
                this.showMessage('Registration failed: ' + data.error, 'error');
            }
        } catch (error) {
            // Demo mode - allow any registration
            console.log('Using demo mode for registration');
            const demoUser = {
                id: Date.now(), // Generate unique ID
                username: username || 'demo',
                email: email || 'demo@example.com'
            };
            localStorage.setItem('token', 'demo-token');
            localStorage.setItem('user', JSON.stringify(demoUser));
            this.currentUser = demoUser;
            this.showDashboard();
            await this.loadDashboardData();
            this.showMessage('Account created successfully (Demo Mode)', 'success');
        }
    }
    
    async loadDashboardData() {
        await Promise.all([
            this.loadFinancialSummary(),
            this.loadRecentTransactions(),
            this.loadBudgetCategories(),
            this.loadReports()
        ]);
    }
    
    async loadFinancialSummary() {
        try {
            const response = await this.apiCall('/financial-summary');
            if (response) {
                document.getElementById('totalIncome').textContent = this.formatCurrency(response.totalIncome);
                document.getElementById('totalExpenses').textContent = this.formatCurrency(response.totalExpenses);
                document.getElementById('netBalance').textContent = this.formatCurrency(response.netBalance);
                
                // Update balance color based on positive/negative
                const balanceElement = document.getElementById('netBalance');
                balanceElement.className = 'amount';
                if (response.netBalance < 0) {
                    balanceElement.style.color = 'var(--danger-color)';
                } else {
                    balanceElement.style.color = 'var(--success-color)';
                }
            }
        } catch (error) {
            console.error('Error loading financial summary:', error);
        }
    }
    
    async loadRecentTransactions() {
        try {
            const response = await this.apiCall('/transactions/recent');
            if (response) {
                this.renderTransactions(response);
            }
        } catch (error) {
            console.error('Error loading transactions:', error);
            this.showEmptyState('transactionsList', 'No transactions found', 'Add your first transaction to get started!');
        }
    }
    
    async loadBudgetCategories() {
        try {
            const response = await this.apiCall('/budget-categories');
            if (response) {
                this.renderBudgetCategories(response);
            }
        } catch (error) {
            console.error('Error loading budget categories:', error);
            this.showEmptyState('budgetsList', 'No budget categories', 'Create your first budget category to start planning!');
        }
    }
    
    async loadReports() {
        try {
            const period = document.getElementById('reportPeriod').value;
            // In a real app, you'd pass the period to the API
            const response = await this.apiCall('/transactions');
            if (response) {
                this.renderReports(response);
            }
        } catch (error) {
            console.error('Error loading reports:', error);
        }
    }
    
    renderTransactions(transactions) {
        const container = document.getElementById('transactionsList');
        
        if (transactions.length === 0) {
            this.showEmptyState('transactionsList', 'No transactions found', 'Add your first transaction to get started!');
            return;
        }
        
        container.innerHTML = transactions.map(transaction => `
            <div class="transaction-item">
                <div class="transaction-info">
                    <div class="transaction-icon ${transaction.type.toLowerCase()}">
                        <i class="fas fa-${transaction.type === 'INCOME' ? 'arrow-up' : 'arrow-down'}"></i>
                    </div>
                    <div class="transaction-details">
                        <h4>${transaction.category}</h4>
                        <p>${transaction.description || 'No description'}</p>
                        <small>${this.formatDate(transaction.date)}</small>
                    </div>
                </div>
                <div class="transaction-amount ${transaction.type.toLowerCase()}">
                    ${transaction.type === 'INCOME' ? '+' : '-'}${this.formatCurrency(transaction.amount)}
                </div>
            </div>
        `).join('');
    }
    
    renderBudgetCategories(categories) {
        const container = document.getElementById('budgetsList');
        
        if (categories.length === 0) {
            this.showEmptyState('budgetsList', 'No budget categories', 'Create your first budget category to start planning!');
            return;
        }
        
        container.innerHTML = categories.map(category => `
            <div class="budget-item">
                <div class="budget-header">
                    <div class="budget-name">${category.categoryName}</div>
                    <div class="budget-limit">${this.formatCurrency(category.budgetLimit)}</div>
                </div>
                <div class="budget-progress">
                    <div class="budget-progress-bar" style="width: 0%"></div>
                </div>
                <div class="budget-used">$0.00 used</div>
            </div>
        `).join('');
    }
    
    renderReports(transactions) {
        // Calculate category breakdown
        const categoryTotals = {};
        transactions.forEach(transaction => {
            if (transaction.type === 'EXPENSE') {
                categoryTotals[transaction.category] = (categoryTotals[transaction.category] || 0) + parseFloat(transaction.amount);
            }
        });
        
        // Render category breakdown
        const container = document.getElementById('categoryBreakdown');
        const categories = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1]);
        
        container.innerHTML = categories.map(([category, amount]) => `
            <div class="category-item">
                <div class="category-name">${category}</div>
                <div class="category-amount">${this.formatCurrency(amount)}</div>
            </div>
        `).join('');
        
        // Update chart
        this.updateChart(transactions);
    }
    
    updateChart(transactions) {
        const ctx = document.getElementById('incomeExpenseChart').getContext('2d');
        
        if (this.chart) {
            this.chart.destroy();
        }
        
        // Calculate totals
        const income = transactions.filter(t => t.type === 'INCOME').reduce((sum, t) => sum + parseFloat(t.amount), 0);
        const expenses = transactions.filter(t => t.type === 'EXPENSE').reduce((sum, t) => sum + parseFloat(t.amount), 0);
        
        this.chart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Income', 'Expenses'],
                datasets: [{
                    data: [income, expenses],
                    backgroundColor: [
                        'rgba(16, 185, 129, 0.8)',
                        'rgba(239, 68, 68, 0.8)'
                    ],
                    borderColor: [
                        'rgba(16, 185, 129, 1)',
                        'rgba(239, 68, 68, 1)'
                    ],
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: 'var(--text-primary)',
                            font: {
                                family: 'Inter'
                            }
                        }
                    }
                }
            }
        });
    }
    
    switchContentTab(tab) {
        document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
        document.querySelectorAll('.content-tabs .tab-btn').forEach(btn => btn.classList.remove('active'));
        
        document.getElementById(tab + 'Tab').classList.add('active');
        document.querySelector(`[data-tab="${tab}"]`).classList.add('active');
        
        // Load data for the active tab
        if (tab === 'reports') {
            this.loadReports();
        }
    }
    
    openTransactionModal(type) {
        document.getElementById('transactionType').value = type;
        document.getElementById('transactionModalTitle').textContent = `Add ${type}`;
        document.getElementById('transactionModal').classList.add('active');
    }
    
    openBudgetModal() {
        document.getElementById('budgetModal').classList.add('active');
    }
    
    closeModal(modalId) {
        document.getElementById(modalId).classList.remove('active');
    }
    
    async handleTransactionSubmit(e) {
        e.preventDefault();
        
        const amount = parseFloat(document.getElementById('transactionAmount').value);
        const category = document.getElementById('transactionCategory').value.trim();
        const type = document.getElementById('transactionType').value;
        const description = document.getElementById('transactionDescription').value.trim();
        
        // Data validation
        if (!amount || amount <= 0) {
            this.showMessage('Please enter a valid amount greater than 0', 'error');
            return;
        }
        
        if (!category) {
            this.showMessage('Please enter a category', 'error');
            return;
        }
        
        const transactionData = {
            amount: amount,
            category: category,
            type: type,
            description: description || 'No description'
        };
        
        try {
            const response = await this.apiCall('/transactions', 'POST', transactionData);
            if (response) {
                this.showMessage('Transaction added successfully!', 'success');
                this.closeModal('transactionModal');
                document.getElementById('transactionForm').reset();
                await this.loadDashboardData();
            }
        } catch (error) {
            console.error('Transaction submission error:', error);
            this.showMessage('Error adding transaction: ' + (error.message || 'Unknown error'), 'error');
        }
    }
    
    async handleBudgetSubmit(e) {
        e.preventDefault();
        
        const categoryName = document.getElementById('budgetCategoryName').value.trim();
        const budgetLimit = parseFloat(document.getElementById('budgetLimit').value);
        
        // Data validation
        if (!categoryName) {
            this.showMessage('Please enter a category name', 'error');
            return;
        }
        
        if (!budgetLimit || budgetLimit <= 0) {
            this.showMessage('Please enter a valid budget limit greater than 0', 'error');
            return;
        }
        
        const budgetData = {
            categoryName: categoryName,
            budgetLimit: budgetLimit
        };
        
        try {
            const response = await this.apiCall('/budget-categories', 'POST', budgetData);
            if (response) {
                this.showMessage('Budget category added successfully!', 'success');
                this.closeModal('budgetModal');
                document.getElementById('budgetForm').reset();
                await this.loadBudgetCategories();
            }
        } catch (error) {
            console.error('Budget submission error:', error);
            this.showMessage('Error adding budget category: ' + (error.message || 'Unknown error'), 'error');
        }
    }
    
    async apiCall(endpoint, method = 'GET', data = null) {
        // For demo purposes, use localStorage-based persistence if backend is not available
        try {
            const token = localStorage.getItem('token');
            const options = {
                method,
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                }
            };
            
            if (data) {
                options.body = JSON.stringify(data);
            }
            
            const response = await fetch(`${this.apiBaseUrl}${endpoint}`, options);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            return await response.json();
        } catch (error) {
            console.log('Using localStorage persistence for:', endpoint);
            return this.handleLocalStorageData(endpoint, method, data);
        }
    }
    
    handleLocalStorageData(endpoint, method, data) {
        const userId = this.currentUser?.id || 'default';
        
        switch (endpoint) {
            case '/financial-summary':
                if (method === 'GET') {
                    return this.getFinancialSummary(userId);
                }
                break;
                
            case '/transactions/recent':
                if (method === 'GET') {
                    const transactions = this.getTransactions(userId);
                    return transactions.slice(0, 5); // Return only recent 5
                }
                break;
                
            case '/transactions':
                if (method === 'GET') {
                    return this.getTransactions(userId);
                } else if (method === 'POST') {
                    return this.addTransaction(userId, data);
                }
                break;
                
            case '/budget-categories':
                if (method === 'GET') {
                    return this.getBudgetCategories(userId);
                } else if (method === 'POST') {
                    return this.addBudgetCategory(userId, data);
                }
                break;
                
            default:
                return null;
        }
    }
    
    // localStorage-based data management methods
    getFinancialSummary(userId) {
        const transactions = this.getTransactions(userId);
        const income = transactions.filter(t => t.type === 'INCOME').reduce((sum, t) => sum + parseFloat(t.amount), 0);
        const expenses = transactions.filter(t => t.type === 'EXPENSE').reduce((sum, t) => sum + parseFloat(t.amount), 0);
        
        return {
            totalIncome: income,
            totalExpenses: expenses,
            netBalance: income - expenses,
            lastUpdated: new Date().toISOString()
        };
    }
    
    getTransactions(userId) {
        const key = `transactions_${userId}`;
        const stored = localStorage.getItem(key);
        if (stored) {
            return JSON.parse(stored);
        }
        
        // Initialize with some demo data if none exists
        const demoTransactions = [
            {
                id: Date.now(),
                amount: 5000,
                category: 'Salary',
                type: 'INCOME',
                description: 'Monthly salary',
                date: new Date().toISOString()
            },
            {
                id: Date.now() + 1,
                amount: 1200,
                category: 'Rent',
                type: 'EXPENSE',
                description: 'Monthly rent payment',
                date: new Date().toISOString()
            },
            {
                id: Date.now() + 2,
                amount: 300,
                category: 'Groceries',
                type: 'EXPENSE',
                description: 'Weekly grocery shopping',
                date: new Date().toISOString()
            }
        ];
        
        this.saveTransactions(userId, demoTransactions);
        return demoTransactions;
    }
    
    saveTransactions(userId, transactions) {
        const key = `transactions_${userId}`;
        localStorage.setItem(key, JSON.stringify(transactions));
    }
    
    addTransaction(userId, transactionData) {
        const transactions = this.getTransactions(userId);
        const newTransaction = {
            id: Date.now(),
            ...transactionData,
            date: new Date().toISOString()
        };
        
        transactions.push(newTransaction);
        this.saveTransactions(userId, transactions);
        
        return newTransaction;
    }
    
    getBudgetCategories(userId) {
        const key = `budget_categories_${userId}`;
        const stored = localStorage.getItem(key);
        if (stored) {
            return JSON.parse(stored);
        }
        
        // Initialize with some demo data if none exists
        const demoCategories = [
            {
                id: 1,
                categoryName: 'Food & Dining',
                budgetLimit: 500
            },
            {
                id: 2,
                categoryName: 'Transportation',
                budgetLimit: 300
            },
            {
                id: 3,
                categoryName: 'Entertainment',
                budgetLimit: 200
            }
        ];
        
        this.saveBudgetCategories(userId, demoCategories);
        return demoCategories;
    }
    
    saveBudgetCategories(userId, categories) {
        const key = `budget_categories_${userId}`;
        localStorage.setItem(key, JSON.stringify(categories));
    }
    
    addBudgetCategory(userId, categoryData) {
        const categories = this.getBudgetCategories(userId);
        const newCategory = {
            id: Date.now(),
            ...categoryData
        };
        
        categories.push(newCategory);
        this.saveBudgetCategories(userId, categories);
        
        return newCategory;
    }
    
    cycleColorTheme() {
        const themes = ['blue', 'purple', 'green', 'red', 'orange', 'pink', 'teal', 'rainbow', 'aurora'];
        const currentIndex = themes.indexOf(this.currentTheme);
        const nextIndex = (currentIndex + 1) % themes.length;
        this.currentTheme = themes[nextIndex];
        
        document.documentElement.setAttribute('data-color-theme', this.currentTheme);
        localStorage.setItem('colorTheme', this.currentTheme);
        
        // Add epic animation for theme change
        document.body.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        document.body.style.transform = 'scale(1.02)';
        
        // Add sparkle effect
        this.createSparkleEffect();
        
        setTimeout(() => {
            document.body.style.transition = '';
            document.body.style.transform = '';
        }, 600);
        
        // Show theme name
        this.showMessage(`Theme changed to: ${this.currentTheme.charAt(0).toUpperCase() + this.currentTheme.slice(1)}`, 'success');
    }
    
    createSparkleEffect() {
        const sparkle = document.createElement('div');
        sparkle.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            width: 20px;
            height: 20px;
            background: radial-gradient(circle, #fff 0%, transparent 70%);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            animation: sparkle 0.6s ease-out forwards;
        `;
        
        const style = document.createElement('style');
        style.textContent = `
            @keyframes sparkle {
                0% { transform: translate(-50%, -50%) scale(0) rotate(0deg); opacity: 1; }
                50% { transform: translate(-50%, -50%) scale(1.5) rotate(180deg); opacity: 0.8; }
                100% { transform: translate(-50%, -50%) scale(3) rotate(360deg); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            document.body.removeChild(sparkle);
            document.head.removeChild(style);
        }, 600);
    }
    
    loadTheme() {
        const savedTheme = localStorage.getItem('colorTheme');
        if (savedTheme) {
            this.currentTheme = savedTheme;
            document.documentElement.setAttribute('data-color-theme', this.currentTheme);
        }
    }
    
    showMessage(message, type = 'info') {
        // Remove existing messages
        document.querySelectorAll('.message').forEach(msg => msg.remove());
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}`;
        messageDiv.textContent = message;
        
        document.querySelector('.main-content').insertBefore(messageDiv, document.querySelector('.summary-cards'));
        
        setTimeout(() => {
            messageDiv.remove();
        }, 5000);
    }
    
    showEmptyState(containerId, title, description) {
        const container = document.getElementById(containerId);
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-inbox"></i>
                <h3>${title}</h3>
                <p>${description}</p>
            </div>
        `;
    }
    
    formatCurrency(amount) {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR'
        }).format(amount);
    }
    
    formatDate(dateString) {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }
    
    logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        this.currentUser = null;
        this.showAuthModal();
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    new FinanceApp();
});

// Add some demo data for testing
const demoData = {
    transactions: [
        {
            id: 1,
            amount: 5000,
            category: 'Salary',
            type: 'INCOME',
            description: 'Monthly salary',
            date: new Date().toISOString()
        },
        {
            id: 2,
            amount: 1200,
            category: 'Rent',
            type: 'EXPENSE',
            description: 'Monthly rent payment',
            date: new Date().toISOString()
        },
        {
            id: 3,
            amount: 300,
            category: 'Groceries',
            type: 'EXPENSE',
            description: 'Weekly grocery shopping',
            date: new Date().toISOString()
        }
    ],
    budgetCategories: [
        {
            id: 1,
            categoryName: 'Food & Dining',
            budgetLimit: 500
        },
        {
            id: 2,
            categoryName: 'Transportation',
            budgetLimit: 300
        },
        {
            id: 3,
            categoryName: 'Entertainment',
            budgetLimit: 200
        }
    ]
};

// Mock API responses for demo
window.mockApiCall = async (endpoint, method = 'GET', data = null) => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    switch (endpoint) {
        case '/financial-summary':
            return {
                totalIncome: 5000,
                totalExpenses: 1500,
                netBalance: 3500,
                lastUpdated: new Date().toISOString()
            };
        case '/transactions/recent':
            return demoData.transactions;
        case '/transactions':
            return demoData.transactions;
        case '/budget-categories':
            return demoData.budgetCategories;
        default:
            throw new Error('Endpoint not found');
    }
};

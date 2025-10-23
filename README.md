# Personal Finance Dashboard

A comprehensive personal finance management web application built with Java Spring Boot backend and vanilla JavaScript frontend.

## Features

### Frontend
- **Responsive Dashboard Interface**: Modern, mobile-friendly design with dynamic color themes
- **Income/Expense Tracking**: Easy transaction input with categorization
- **Budget Planning**: Set budget limits for different categories
- **Financial Reports**: Visual charts and category breakdowns
- **Real-time Updates**: Live financial summary and transaction history
- **Dynamic Color Scheme**: 7 beautiful color themes with smooth transitions

### Backend
- **RESTful API**: Complete CRUD operations for all entities
- **JWT Authentication**: Secure user authentication and authorization
- **Database Integration**: MySQL with JPA/Hibernate
- **Financial Calculations**: Automatic summary updates and reporting
- **CORS Support**: Cross-origin requests for frontend integration

### Database Schema
- **Users**: User authentication and profile management
- **Transactions**: Income and expense tracking with categories
- **Budget Categories**: Budget planning and limits
- **Financial Summaries**: Aggregated financial data

## Technology Stack

### Backend
- Java 17
- Spring Boot 3.2.0
- Spring Security with JWT
- Spring Data JPA
- MySQL 8.0
- Maven

### Frontend
- Vanilla JavaScript (ES6+)
- HTML5 & CSS3
- Chart.js for visualizations
- Font Awesome icons
- Responsive design with CSS Grid/Flexbox

## Setup Instructions

### Prerequisites
- Java 17 or higher
- Maven 3.6+
- MySQL 8.0+
- Node.js (for serving frontend)

### Backend Setup

1. **Database Setup**
   ```sql
   CREATE DATABASE personal_finance;
   CREATE USER 'finance_user'@'localhost' IDENTIFIED BY 'finance_password';
   GRANT ALL PRIVILEGES ON personal_finance.* TO 'finance_user'@'localhost';
   FLUSH PRIVILEGES;
   ```

2. **Update Database Configuration**
   Edit `src/main/resources/application.properties`:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/personal_finance?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC
   spring.datasource.username=finance_user
   spring.datasource.password=finance_password
   ```

3. **Run the Application**
   ```bash
   mvn spring-boot:run
   ```
   The backend will be available at `http://localhost:8080`

### Frontend Setup

1. **Serve the Frontend**
   ```bash
   # Using Python (if available)
   cd public
   python -m http.server 3000
   
   # Or using Node.js
   npx serve public -p 3000
   
   # Or using any static file server
   ```

2. **Access the Application**
   Open `http://localhost:3000` in your browser

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Transactions
- `GET /api/transactions` - Get all transactions
- `GET /api/transactions/recent` - Get recent transactions
- `POST /api/transactions` - Create transaction
- `PUT /api/transactions/{id}` - Update transaction
- `DELETE /api/transactions/{id}` - Delete transaction

### Budget Categories
- `GET /api/budget-categories` - Get all budget categories
- `POST /api/budget-categories` - Create budget category
- `PUT /api/budget-categories/{id}` - Update budget category
- `DELETE /api/budget-categories/{id}` - Delete budget category

### Financial Summary
- `GET /api/financial-summary` - Get financial summary

## Usage

### Getting Started
1. Register a new account or login
2. Add your first income transaction
3. Set up budget categories
4. Track your expenses
5. Monitor your financial health through the dashboard

### Features Overview

#### Dashboard
- **Financial Summary Cards**: View total income, expenses, and net balance
- **Quick Actions**: Add income, expenses, or budget categories
- **Recent Transactions**: See your latest financial activity
- **Budget Planning**: Manage your spending limits
- **Financial Reports**: Visual insights into your spending patterns

#### Dynamic Themes
- Click the palette icon in the header to cycle through 7 color themes
- Themes include: Blue, Purple, Green, Red, Orange, Pink, and Teal
- Theme preference is saved locally

#### Mobile Responsive
- Fully responsive design that works on all devices
- Touch-friendly interface for mobile users
- Optimized layouts for different screen sizes

## Development

### Project Structure
```
├── src/main/java/com/finance/app/
│   ├── entity/          # JPA entities
│   ├── repository/      # Data access layer
│   ├── service/         # Business logic
│   ├── controller/      # REST controllers
│   ├── dto/            # Data transfer objects
│   ├── security/       # Security configuration
│   └── util/           # Utility classes
├── src/main/resources/
│   └── application.properties
├── public/
│   ├── index.html      # Main HTML file
│   ├── styles.css      # CSS styles
│   └── app.js          # JavaScript application
└── pom.xml            # Maven configuration
```

### Adding New Features
1. Create entity classes in `entity/` package
2. Add repository interfaces in `repository/` package
3. Implement business logic in `service/` package
4. Create REST endpoints in `controller/` package
5. Update frontend JavaScript for new functionality

## Contributing
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License
This project is open source and available under the MIT License.

## Support
For issues and questions, please create an issue in the repository or contact the development team.

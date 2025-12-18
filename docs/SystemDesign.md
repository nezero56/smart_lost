# Smart Lost & Found Item Recovery System - System Design

## 1. Problem Statement

Traditional lost and found systems are inefficient and lack proper organization, leading to:
- Items remaining unclaimed for extended periods
- Difficulty in matching lost items with found items
- Poor communication between finders and losers
- Lack of centralized tracking and management system
- Manual processes that are time-consuming and error-prone

## 2. Solution Overview

The Smart Lost & Found Item Recovery System is a web-based application that automates the process of matching lost and found items using intelligent algorithms and provides a centralized platform for users to report and search for items.

## 3. System Architecture

### 3.1 High-Level Architecture
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React.js      │    │   Spring Boot   │    │     MySQL       │
│   Frontend      │◄──►│    Backend      │◄──►│   Database      │
│                 │    │                 │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
        │                        │                        │
        │                        │                        │
        ▼                        ▼                        ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Web Browser   │    │  REST APIs      │    │  Data Storage   │
│   User Interface│    │  Business Logic │    │  Persistence    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### 3.2 Technology Stack
- **Frontend**: React.js, Bootstrap, Axios
- **Backend**: Java Spring Boot, Spring Security, Spring Data JPA
- **Database**: MySQL
- **Authentication**: JWT (JSON Web Tokens)
- **Containerization**: Docker
- **Build Tools**: Maven (Backend), npm (Frontend)

## 4. Design Patterns Implemented

### 4.1 Strategy Pattern (Matching Algorithm)
The matching service uses the Strategy pattern to implement different matching algorithms:

```java
public class MatchingService {
    private BigDecimal calculateMatchScore(LostItem lostItem, FoundItem foundItem) {
        // Strategy implementation for calculating match scores
        // Based on category, color, brand, and description similarity
    }
}
```

### 4.2 Repository Pattern
Data access is abstracted using Spring Data JPA repositories:

```java
@Repository
public interface LostItemRepository extends JpaRepository<LostItem, Long> {
    List<LostItem> findByStatus(LostItem.ItemStatus status);
    List<LostItem> searchActiveItems(String keyword);
}
```

### 4.3 MVC Pattern
The application follows Model-View-Controller architecture:
- **Model**: JPA Entities (User, LostItem, FoundItem, Match)
- **View**: React Components
- **Controller**: Spring REST Controllers

## 5. Database Design

### 5.1 Entity Relationship Diagram
```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│    Users    │     │ Categories  │     │ Lost_Items  │
├─────────────┤     ├─────────────┤     ├─────────────┤
│ id (PK)     │     │ id (PK)     │     │ id (PK)     │
│ username    │     │ name        │     │ user_id(FK) │
│ email       │     │ description │     │ category_id │
│ password    │     │ created_at  │     │ title       │
│ full_name   │     └─────────────┘     │ description │
│ phone       │           │             │ location    │
│ created_at  │           │             │ date_lost   │
│ updated_at  │           │             │ color       │
│ is_active   │           │             │ brand       │
└─────────────┘           │             │ status      │
      │                   │             │ created_at  │
      │                   │             │ updated_at  │
      │                   │             └─────────────┘
      │                   │                   │
      │                   │                   │
      │                   ▼                   │
      │             ┌─────────────┐           │
      │             │Found_Items  │           │
      │             ├─────────────┤           │
      │             │ id (PK)     │           │
      │             │ user_id(FK) │           │
      │             │ category_id │           │
      │             │ title       │           │
      │             │ description │           │
      │             │ location    │           │
      │             │ date_found  │           │
      │             │ color       │           │
      │             │ brand       │           │
      │             │ image_url   │           │
      │             │ status      │           │
      │             │ created_at  │           │
      │             │ updated_at  │           │
      │             └─────────────┘           │
      │                   │                   │
      │                   │                   │
      └───────────────────┼───────────────────┘
                          │
                          ▼
                    ┌─────────────┐
                    │   Matches   │
                    ├─────────────┤
                    │ id (PK)     │
                    │ lost_id(FK) │
                    │ found_id(FK)│
                    │ match_score │
                    │ status      │
                    │ created_at  │
                    └─────────────┘
```

## 6. API Design

### 6.1 Authentication Endpoints
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### 6.2 Item Management Endpoints
- `GET /api/lost-items` - Get all active lost items
- `POST /api/lost-items` - Report a lost item
- `GET /api/lost-items/my-items` - Get user's lost items
- `GET /api/lost-items/search?keyword=` - Search lost items

- `GET /api/found-items` - Get all available found items
- `POST /api/found-items` - Report a found item
- `GET /api/found-items/my-items` - Get user's found items
- `GET /api/found-items/search?keyword=` - Search found items

### 6.3 Matching Endpoints
- `GET /api/matches/lost-item/{id}` - Get matches for lost item
- `GET /api/matches/found-item/{id}` - Get matches for found item
- `PUT /api/matches/{id}/status` - Update match status

### 6.4 Category Endpoints
- `GET /api/categories` - Get all categories

## 7. Security Design

### 7.1 Authentication & Authorization
- JWT-based authentication
- Password encryption using BCrypt
- Role-based access control
- Protected API endpoints

### 7.2 Data Validation
- Input validation on both frontend and backend
- SQL injection prevention
- XSS protection
- CSRF protection

## 8. Matching Algorithm

### 8.1 Smart Matching Logic
The system uses a weighted scoring algorithm to match lost and found items:

1. **Category Match (30%)**: Items must be in the same category
2. **Color Match (25%)**: Color similarity comparison
3. **Brand Match (25%)**: Brand name matching
4. **Description Similarity (20%)**: Keyword-based text analysis

### 8.2 Match Score Calculation
```java
private BigDecimal calculateMatchScore(LostItem lostItem, FoundItem foundItem) {
    double score = 0.0;
    
    // Category match (mandatory)
    if (lostItem.getCategory().equals(foundItem.getCategory())) {
        score += 0.3;
    } else {
        return BigDecimal.ZERO;
    }
    
    // Color, brand, and description matching logic
    // Returns score between 0.0 and 1.0
}
```

## 9. Performance Considerations

### 9.1 Database Optimization
- Indexed columns for search operations
- Connection pooling
- Query optimization

### 9.2 Caching Strategy
- Application-level caching for categories
- Database query result caching
- Static resource caching

### 9.3 Scalability
- Stateless application design
- Horizontal scaling capability
- Load balancing support

## 10. Deployment Architecture

### 10.1 Containerization
- Docker containers for each service
- Docker Compose for local development
- Production-ready container orchestration

### 10.2 Environment Configuration
- Development, staging, and production environments
- Environment-specific configuration
- Secrets management

## 11. Monitoring and Logging

### 11.1 Application Monitoring
- Health check endpoints
- Performance metrics
- Error tracking

### 11.2 Logging Strategy
- Structured logging
- Log levels (DEBUG, INFO, WARN, ERROR)
- Centralized log management
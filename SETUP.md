# Smart Lost & Found System - Setup Guide

## Prerequisites

Before setting up the project, ensure you have the following installed:

- **Java 17** or higher
- **Node.js 18** or higher
- **MySQL 8.0** or higher
- **Docker** and **Docker Compose** (for containerized deployment)
- **Git** for version control
- **Maven 3.6+** (or use the included Maven wrapper)

## Project Structure

```
GATESIDeborah/
├── backend/                 # Spring Boot application
│   ├── src/
│   ├── pom.xml
│   └── mvnw
├── frontend/               # React application
│   ├── src/
│   ├── public/
│   └── package.json
├── database/               # SQL scripts
│   └── schema.sql
├── docker/                 # Docker configuration
│   ├── Dockerfile.backend
│   ├── Dockerfile.frontend
│   └── docker-compose.yml
├── docs/                   # Documentation
├── tests/                  # Test plans and cases
└── README.md
```

## Setup Methods

### Method 1: Docker Compose (Recommended)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd GATESIDeborah
   ```

2. **Build and run with Docker Compose**
   ```bash
   cd docker
   docker-compose up --build
   ```

3. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8080
   - MySQL: localhost:3306

### Method 2: Manual Setup

#### Database Setup

1. **Install MySQL 8.0**
   - Download from https://dev.mysql.com/downloads/mysql/

2. **Create database**
   ```sql
   CREATE DATABASE lost_found_db;
   ```

3. **Run schema script**
   ```bash
   mysql -u root -p lost_found_db < database/schema.sql
   ```

#### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Update database configuration**
   Edit `src/main/resources/application.yml`:
   ```yaml
   spring:
     datasource:
       url: jdbc:mysql://localhost:3306/lost_found_db
       username: root
       password: your_password
   ```

3. **Build and run the application**
   ```bash
   # Using Maven wrapper (recommended)
   ./mvnw clean install
   ./mvnw spring-boot:run
   
   # Or using installed Maven
   mvn clean install
   mvn spring-boot:run
   ```

4. **Verify backend is running**
   - API should be available at http://localhost:8080
   - Health check: http://localhost:8080/api/categories

#### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```

4. **Access the application**
   - Frontend: http://localhost:3000

## Configuration

### Environment Variables

#### Backend Configuration
Create `backend/src/main/resources/application-local.yml`:
```yaml
server:
  port: 8080

spring:
  datasource:
    url: jdbc:mysql://localhost:3306/lost_found_db
    username: ${DB_USERNAME:root}
    password: ${DB_PASSWORD:password}
    
jwt:
  secret: ${JWT_SECRET:mySecretKey123456789012345678901234567890}
  expiration: ${JWT_EXPIRATION:86400000}
```

#### Frontend Configuration
Create `frontend/.env.local`:
```
REACT_APP_API_URL=http://localhost:8080/api
REACT_APP_ENVIRONMENT=development
```

### Database Configuration

#### Production Database Setup
```sql
-- Create production user
CREATE USER 'lostfound_user'@'%' IDENTIFIED BY 'secure_password';
GRANT ALL PRIVILEGES ON lost_found_db.* TO 'lostfound_user'@'%';
FLUSH PRIVILEGES;
```

## Testing

### Backend Tests
```bash
cd backend
./mvnw test
```

### Frontend Tests
```bash
cd frontend
npm test
```

### Integration Tests
```bash
# Start all services first
docker-compose up -d

# Run integration tests
cd tests
# Add your integration test commands here
```

## Build for Production

### Backend Production Build
```bash
cd backend
./mvnw clean package -Pprod
```

### Frontend Production Build
```bash
cd frontend
npm run build
```

### Docker Production Build
```bash
cd docker
docker-compose -f docker-compose.prod.yml up --build
```

## Troubleshooting

### Common Issues

1. **Port Already in Use**
   ```bash
   # Check what's using the port
   netstat -ano | findstr :8080
   netstat -ano | findstr :3000
   
   # Kill the process or change ports in configuration
   ```

2. **Database Connection Issues**
   - Verify MySQL is running
   - Check credentials in application.yml
   - Ensure database exists
   - Check firewall settings

3. **Frontend Build Issues**
   ```bash
   # Clear npm cache
   npm cache clean --force
   
   # Delete node_modules and reinstall
   rm -rf node_modules
   npm install
   ```

4. **Backend Build Issues**
   ```bash
   # Clean Maven cache
   ./mvnw clean
   
   # Skip tests if needed
   ./mvnw clean install -DskipTests
   ```

### Docker Issues

1. **Container Build Failures**
   ```bash
   # Clean Docker cache
   docker system prune -a
   
   # Rebuild without cache
   docker-compose build --no-cache
   ```

2. **Database Initialization Issues**
   ```bash
   # Remove volumes and restart
   docker-compose down -v
   docker-compose up --build
   ```

## Development Workflow

### Git Workflow
```bash
# Clone repository
git clone <repository-url>
cd GATESIDeborah

# Create feature branch
git checkout -b feature/your-feature-name

# Make changes and commit
git add .
git commit -m "Add your feature description"

# Push to remote
git push origin feature/your-feature-name

# Create pull request
```

### Code Quality

#### Backend Code Standards
- Follow Google Java Style Guide
- Use SonarLint for code quality
- Maintain test coverage > 80%

#### Frontend Code Standards
- Use ESLint and Prettier
- Follow React best practices
- Use TypeScript for type safety (optional)

### IDE Setup

#### IntelliJ IDEA / Eclipse
1. Import as Maven project
2. Install Spring Boot plugin
3. Configure code formatter
4. Set up run configurations

#### VS Code
1. Install Java Extension Pack
2. Install Spring Boot Extension Pack
3. Install ES7+ React/Redux/React-Native snippets
4. Configure debugging

## Deployment

### Local Development
- Use Docker Compose for consistent environment
- Hot reload enabled for both frontend and backend

### Staging Environment
- Deploy using Docker containers
- Use environment-specific configurations
- Run automated tests

### Production Environment
- Use production-grade database
- Enable SSL/HTTPS
- Configure monitoring and logging
- Set up backup strategies

## Monitoring and Maintenance

### Health Checks
- Backend: http://localhost:8080/actuator/health
- Database connectivity
- API response times

### Logging
- Application logs in `logs/` directory
- Database query logs
- Error tracking and alerting

### Backup
- Regular database backups
- Configuration backups
- Code repository backups

## Support

For issues and questions:
1. Check this documentation
2. Review troubleshooting section
3. Check project issues on GitHub
4. Contact development team

## Version Control

### Git Configuration
```bash
# Configure Git (first time setup)
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# Initialize repository (if not cloned)
git init
git remote add origin <repository-url>
```

### Branch Strategy
- `main`: Production-ready code
- `develop`: Integration branch
- `feature/*`: Feature development
- `hotfix/*`: Critical fixes
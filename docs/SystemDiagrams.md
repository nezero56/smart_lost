# Smart Lost & Found System - System Diagrams

## 1. Activity Diagram - Report Lost Item

```
┌─────────────────┐
│ User Login      │
└─────────┬───────┘
          │
          ▼
┌─────────────────┐
│ Navigate to     │
│ Report Lost     │
└─────────┬───────┘
          │
          ▼
┌─────────────────┐
│ Fill Item Form  │
│ - Category      │
│ - Title         │
│ - Description   │
│ - Location      │
│ - Date          │
│ - Color         │
│ - Brand         │
└─────────┬───────┘
          │
          ▼
┌─────────────────┐      ┌─────────────────┐
│ Validate Form   │─────►│ Show Error      │
│ Data            │      │ Message         │
└─────────┬───────┘      └─────────────────┘
          │ Valid
          ▼
┌─────────────────┐
│ Save Lost Item  │
│ to Database     │
└─────────┬───────┘
          │
          ▼
┌─────────────────┐
│ Trigger Matching│
│ Algorithm       │
└─────────┬───────┘
          │
          ▼
┌─────────────────┐
│ Search for      │
│ Potential       │
│ Matches         │
└─────────┬───────┘
          │
          ▼
┌─────────────────┐      ┌─────────────────┐
│ Calculate Match │─────►│ Save Matches    │
│ Scores          │      │ (Score > 60%)   │
└─────────────────┘      └─────────┬───────┘
                                   │
                                   ▼
                         ┌─────────────────┐
                         │ Notify User of  │
                         │ Potential       │
                         │ Matches         │
                         └─────────────────┘
```

## 2. Data Flow Diagram - Level 0 (Context Diagram)

```
                    ┌─────────────────────────────────────┐
                    │                                     │
┌──────────┐       │    Smart Lost & Found System        │       ┌──────────┐
│          │       │                                     │       │          │
│   User   │◄─────►│  - Report Lost/Found Items          │◄─────►│ Database │
│          │       │  - Search Items                     │       │          │
└──────────┘       │  - Match Items                      │       └──────────┘
                    │  - User Management                  │
┌──────────┐       │                                     │       ┌──────────┐
│          │       │                                     │       │          │
│  Admin   │◄─────►│                                     │◄─────►│Email/SMS │
│          │       │                                     │       │ Service  │
└──────────┘       └─────────────────────────────────────┘       └──────────┘
```

## 3. Data Flow Diagram - Level 1 (System Overview)

```
┌──────────┐    1.0 User Data    ┌─────────────────┐    User Info    ┌──────────┐
│          │────────────────────►│                 │────────────────►│          │
│   User   │                     │ User Management │                 │ Database │
│          │◄────────────────────│     System      │◄────────────────│          │
└──────────┘    Auth Token       └─────────────────┘    User Data    └──────────┘
     │                                    │
     │ 2.0 Item Data                      │ User Session
     ▼                                    ▼
┌─────────────────┐    Item Details    ┌──────────┐
│                 │────────────────────►│          │
│ Item Management │                     │ Database │
│     System      │◄────────────────────│          │
└─────────┬───────┘    Stored Items     └──────────┘
          │
          │ 3.0 Match Request
          ▼
┌─────────────────┐    Match Data      ┌──────────┐
│                 │────────────────────►│          │
│ Matching Engine │                     │ Database │
│                 │◄────────────────────│          │
└─────────┬───────┘    Item Data        └──────────┘
          │
          │ 4.0 Notification
          ▼
┌─────────────────┐    Notification    ┌──────────┐
│                 │────────────────────►│          │
│ Notification    │                     │   User   │
│    System       │                     │          │
└─────────────────┘                     └──────────┘
```

## 4. Sequence Diagram - User Registration and Login

```
User        Frontend      Backend       Database
 │              │            │             │
 │──Register────►│            │             │
 │              │──POST──────►│             │
 │              │ /auth/     │             │
 │              │ register   │             │
 │              │            │──Validate───►│
 │              │            │   Data      │
 │              │            │◄────────────│
 │              │            │──Hash───────►│
 │              │            │ Password    │
 │              │            │◄────────────│
 │              │            │──Save───────►│
 │              │            │  User       │
 │              │            │◄────────────│
 │              │◄───Success─│             │
 │◄─────────────│            │             │
 │              │            │             │
 │──Login───────►│            │             │
 │              │──POST──────►│             │
 │              │ /auth/     │             │
 │              │ login      │             │
 │              │            │──Verify─────►│
 │              │            │ Credentials │
 │              │            │◄────────────│
 │              │            │──Generate───►│
 │              │            │  JWT        │
 │              │            │◄────────────│
 │              │◄───Token───│             │
 │◄─────────────│            │             │
```

## 5. Sequence Diagram - Smart Matching Process

```
User      Frontend    Backend     MatchingService   Database
 │            │          │              │             │
 │─Report─────►│          │              │             │
 │ Lost Item  │          │              │             │
 │            │──POST────►│              │             │
 │            │          │──Save────────►│             │
 │            │          │  Item        │──Store──────►│
 │            │          │              │  Item       │
 │            │          │              │◄────────────│
 │            │          │◄─────────────│             │
 │            │          │──Trigger─────►│             │
 │            │          │  Matching    │             │
 │            │          │              │──Get────────►│
 │            │          │              │ Found Items │
 │            │          │              │◄────────────│
 │            │          │              │──Calculate──►│
 │            │          │              │ Match Score │
 │            │          │              │◄────────────│
 │            │          │              │──Save───────►│
 │            │          │              │ Matches     │
 │            │          │              │◄────────────│
 │            │          │◄─────────────│             │
 │            │◄─Success─│              │             │
 │◄───────────│          │              │             │
```

## 6. Component Diagram - System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Frontend Layer                           │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │   Login     │  │   Dashboard │  │  Item Forms │         │
│  │ Component   │  │  Component  │  │  Component  │         │
│  └─────────────┘  └─────────────┘  └─────────────┘         │
│                                                             │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │   Search    │  │   My Items  │  │ Navigation  │         │
│  │ Component   │  │  Component  │  │ Component   │         │
│  └─────────────┘  └─────────────┘  └─────────────┘         │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ HTTP/REST API
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    Backend Layer                            │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │    Auth     │  │  Lost Item  │  │ Found Item  │         │
│  │ Controller  │  │ Controller  │  │ Controller  │         │
│  └─────────────┘  └─────────────┘  └─────────────┘         │
│                                                             │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │    User     │  │  Matching   │  │   Match     │         │
│  │  Service    │  │  Service    │  │ Controller  │         │
│  └─────────────┘  └─────────────┘  └─────────────┘         │
│                                                             │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │    User     │  │ Lost Item   │  │ Found Item  │         │
│  │ Repository  │  │ Repository  │  │ Repository  │         │
│  └─────────────┘  └─────────────┘  └─────────────┘         │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ JPA/Hibernate
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                   Database Layer                            │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │    Users    │  │ Lost Items  │  │Found Items  │         │
│  │    Table    │  │    Table    │  │   Table     │         │
│  └─────────────┘  └─────────────┘  └─────────────┘         │
│                                                             │
│  ┌─────────────┐  ┌─────────────┐                          │
│  │ Categories  │  │   Matches   │                          │
│  │   Table     │  │    Table    │                          │
│  └─────────────┘  └─────────────┘                          │
└─────────────────────────────────────────────────────────────┘
```

## 7. Deployment Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                    Docker Host                              │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────────┐    ┌─────────────────┐                │
│  │   Frontend      │    │    Backend      │                │
│  │   Container     │    │   Container     │                │
│  │                 │    │                 │                │
│  │ React App       │    │ Spring Boot     │                │
│  │ Port: 3000      │    │ Port: 8080      │                │
│  └─────────────────┘    └─────────────────┘                │
│           │                       │                        │
│           │                       │                        │
│           └───────────┬───────────┘                        │
│                       │                                    │
│                       ▼                                    │
│  ┌─────────────────────────────────────┐                   │
│  │         Database Container          │                   │
│  │                                     │                   │
│  │         MySQL 8.0                   │                   │
│  │         Port: 3306                  │                   │
│  │                                     │                   │
│  │  ┌─────────────────────────────┐    │                   │
│  │  │     lost_found_db           │    │                   │
│  │  │                             │    │                   │
│  │  │  - users                    │    │                   │
│  │  │  - categories               │    │                   │
│  │  │  - lost_items               │    │                   │
│  │  │  - found_items              │    │                   │
│  │  │  - matches                  │    │                   │
│  │  └─────────────────────────────┘    │                   │
│  └─────────────────────────────────────┘                   │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ External Access
                              ▼
                    ┌─────────────────┐
                    │   Web Browser   │
                    │                 │
                    │ http://         │
                    │ localhost:3000  │
                    └─────────────────┘
```

## 8. Class Diagram - Core Entities

```
┌─────────────────┐         ┌─────────────────┐
│      User       │         │    Category     │
├─────────────────┤         ├─────────────────┤
│ - id: Long      │         │ - id: Long      │
│ - username      │         │ - name: String  │
│ - email         │         │ - description   │
│ - password      │         │ - createdAt     │
│ - fullName      │         └─────────────────┘
│ - phone         │                  │
│ - createdAt     │                  │
│ - updatedAt     │                  │
│ - isActive      │                  │
└─────────────────┘                  │
         │                           │
         │ 1                         │
         │                           │
         │ *                         │ *
┌─────────────────┐         ┌─────────────────┐
│    LostItem     │         │   FoundItem     │
├─────────────────┤         ├─────────────────┤
│ - id: Long      │         │ - id: Long      │
│ - user: User    │         │ - user: User    │
│ - category      │◄────────┤ - category      │
│ - title         │         │ - title         │
│ - description   │         │ - description   │
│ - locationLost  │         │ - locationFound │
│ - dateLost      │         │ - dateFound     │
│ - color         │         │ - color         │
│ - brand         │         │ - brand         │
│ - status        │         │ - imageUrl      │
│ - createdAt     │         │ - status        │
│ - updatedAt     │         │ - createdAt     │
└─────────────────┘         │ - updatedAt     │
         │                  └─────────────────┘
         │                           │
         │ 1                         │ 1
         │                           │
         │ *                         │ *
         └─────────┬─────────────────┘
                   │
                   ▼
         ┌─────────────────┐
         │     Match       │
         ├─────────────────┤
         │ - id: Long      │
         │ - lostItem      │
         │ - foundItem     │
         │ - matchScore    │
         │ - status        │
         │ - createdAt     │
         └─────────────────┘
```
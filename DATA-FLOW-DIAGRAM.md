# Data Flow Diagram - Real Estate Angular Application

## 1. Overall System Architecture

```mermaid
graph TB
    subgraph "Client Side (Angular)"
        A[Angular App] --> B[NgRx Store]
        A --> C[Services Layer]
        A --> D[Components]
        A --> E[Guards & Interceptors]
    end
    
    subgraph "Data Layer"
        F[LocalStorage] --> G[Future: Firebase Firestore]
    end
    
    subgraph "Backend (Conceptual)"
        H[Express.js API]
        I[Authentication Service]
        J[File Upload Service]
    end
    
    C --> F
    C --> H
    E --> I
    D --> J
    
    style A fill:#00B98E,color:#fff
    style B fill:#FF6922,color:#fff
    style F fill:#EFFDF5
    style G fill:#0E2E50,color:#fff
```

## 2. Authentication Flow

```mermaid
sequenceDiagram
    participant U as User
    participant L as Login Component
    participant AS as Auth Service
    participant S as NgRx Store
    participant LS as LocalStorage
    participant G as Route Guards
    
    U->>L: Enter credentials
    L->>AS: login(credentials)
    AS->>LS: Validate credentials
    LS-->>AS: User data + token
    AS->>S: dispatch(loginSuccess)
    S->>S: Update auth state
    AS->>LS: Store token & user
    AS-->>L: Success response
    L->>G: Navigate to dashboard
    G->>S: Check auth state
    S-->>G: isAuthenticated: true
    G-->>U: Allow access
```

## 3. Property Management Flow

```mermaid
graph LR
    subgraph "Public Users"
        A[Browse Properties] --> B[View Details]
        B --> C[Contact Seller]
    end
    
    subgraph "Customers"
        D[Save Favorites] --> E[Manage Inquiries]
        E --> F[View History]
    end
    
    subgraph "Sellers"
        G[Create Property] --> H[Upload Images]
        H --> I[Manage Listings]
        I --> J[View Analytics]
    end
    
    subgraph "Admin"
        K[Approve Sellers] --> L[Manage All Properties]
        L --> M[System Settings]
    end
    
    A --> D
    B --> D
    G --> A
    K --> G
    
    style A fill:#00B98E,color:#fff
    style G fill:#FF6922,color:#fff
    style K fill:#0E2E50,color:#fff
```

## 4. State Management Flow (NgRx)

```mermaid
graph TB
    subgraph "Components"
        A[Property List Component]
        B[Property Detail Component]
        C[Seller Dashboard Component]
    end
    
    subgraph "NgRx Store"
        D[Actions]
        E[Reducers]
        F[Effects]
        G[Selectors]
    end
    
    subgraph "Services"
        H[Property Service]
        I[Auth Service]
        J[Storage Service]
    end
    
    A --> D
    B --> D
    C --> D
    
    D --> E
    D --> F
    
    F --> H
    F --> I
    F --> J
    
    H --> J
    
    E --> G
    G --> A
    G --> B
    G --> C
    
    style D fill:#00B98E,color:#fff
    style E fill:#FF6922,color:#fff
    style F fill:#EFFDF5
    style G fill:#0E2E50,color:#fff
```

## 5. Role-Based Access Control Flow

```mermaid
graph TD
    A[User Login] --> B{Authentication Success?}
    B -->|No| C[Redirect to Login]
    B -->|Yes| D{Check User Role}
    
    D -->|Public| E[Public Routes Only]
    D -->|Customer| F[Customer Dashboard]
    D -->|Seller| G{Seller Approved?}
    D -->|Admin| H[Admin Dashboard]
    
    G -->|No| I[Pending Approval Page]
    G -->|Yes| J[Seller Dashboard]
    
    E --> K[Browse Properties]
    F --> L[Manage Favorites]
    J --> M[Manage Properties]
    H --> N[System Management]
    
    style A fill:#00B98E,color:#fff
    style D fill:#FF6922,color:#fff
    style G fill:#EFFDF5
    style H fill:#0E2E50,color:#fff
```

## 6. Property Search & Filter Flow

```mermaid
sequenceDiagram
    participant U as User
    participant SC as Search Component
    participant PS as Property Service
    participant S as NgRx Store
    participant LS as LocalStorage
    
    U->>SC: Enter search criteria
    SC->>S: dispatch(setFilters)
    S->>S: Update filter state
    SC->>PS: searchProperties(filters)
    PS->>LS: Query with filters
    LS-->>PS: Filtered results
    PS->>S: dispatch(loadPropertiesSuccess)
    S->>S: Update properties state
    S-->>SC: Updated property list
    SC-->>U: Display results
```

## 7. File Upload Flow (Property Images)

```mermaid
graph LR
    A[Select Images] --> B[Validate Files]
    B --> C[Create FormData]
    C --> D[Upload Service]
    D --> E[Progress Tracking]
    E --> F[LocalStorage/API]
    F --> G[Update Property]
    G --> H[Refresh UI]
    
    style A fill:#00B98E,color:#fff
    style D fill:#FF6922,color:#fff
    style F fill:#EFFDF5
    style H fill:#0E2E50,color:#fff
```

## 8. Seller Approval Workflow

```mermaid
stateDiagram-v2
    [*] --> Registered: User registers as seller
    Registered --> PendingApproval: Submit application
    PendingApproval --> UnderReview: Admin reviews
    UnderReview --> Approved: Admin approves
    UnderReview --> Rejected: Admin rejects
    Rejected --> PendingApproval: Resubmit application
    Approved --> Active: Can create properties
    Active --> Suspended: Admin action
    Suspended --> Active: Admin reactivates
    
    note right of PendingApproval
        Limited access
        Cannot create properties
    end note
    
    note right of Approved
        Full seller access
        Can manage properties
    end note
```

## 9. Data Persistence Strategy

```mermaid
graph TB
    subgraph "Current Implementation (LocalStorage)"
        A[Angular Services] --> B[LocalStorage API]
        B --> C[JSON Serialization]
        C --> D[Browser Storage]
    end
    
    subgraph "Future Implementation (Firebase)"
        E[Angular Services] --> F[Firebase SDK]
        F --> G[Firestore Database]
        G --> H[Real-time Sync]
    end
    
    subgraph "Migration Path"
        I[Storage Service Abstraction]
        J[Environment Configuration]
        K[Feature Flags]
    end
    
    A --> I
    E --> I
    I --> J
    J --> K
    
    style A fill:#00B98E,color:#fff
    style E fill:#FF6922,color:#fff
    style I fill:#EFFDF5
    style G fill:#0E2E50,color:#fff
```

## 10. Component Communication Patterns

```mermaid
graph TB
    subgraph "Parent-Child Communication"
        A[Property List] -->|@Input| B[Property Card]
        B -->|@Output| A
    end
    
    subgraph "Service Communication"
        C[Search Component] --> D[Property Service]
        E[Filter Component] --> D
        D --> F[NgRx Store]
    end
    
    subgraph "State-Based Communication"
        G[Component A] --> H[NgRx Actions]
        H --> I[NgRx Store]
        I --> J[Component B]
        I --> K[Component C]
    end
    
    style A fill:#00B98E,color:#fff
    style D fill:#FF6922,color:#fff
    style I fill:#0E2E50,color:#fff
```

## 11. Error Handling Flow

```mermaid
sequenceDiagram
    participant C as Component
    participant S as Service
    participant I as Error Interceptor
    participant NS as Notification Service
    participant U as User
    
    C->>S: API Request
    S->>I: HTTP Error
    I->>I: Process Error
    I->>NS: Show Notification
    NS->>U: Display Error Message
    I->>S: Return Error Observable
    S->>C: Handle Error State
    C->>U: Update UI (Loading = false)
```

## 12. Performance Optimization Flow

```mermaid
graph LR
    A[Lazy Loading] --> B[OnPush Strategy]
    B --> C[Virtual Scrolling]
    C --> D[Image Lazy Loading]
    D --> E[Service Workers]
    E --> F[Bundle Optimization]
    
    G[Route Guards] --> H[Preloading Strategy]
    H --> I[Caching Strategy]
    I --> J[Memory Management]
    
    style A fill:#00B98E,color:#fff
    style E fill:#FF6922,color:#fff
    style I fill:#EFFDF5
    style J fill:#0E2E50,color:#fff
```

## Key Data Flow Principles

1. **Unidirectional Data Flow**: Data flows down through @Input properties, events flow up through @Output events
2. **Centralized State**: NgRx store manages application state, components subscribe to state changes
3. **Service Layer**: Business logic isolated in services, components focus on presentation
4. **Reactive Programming**: RxJS observables for async operations and data streams
5. **Type Safety**: TypeScript interfaces ensure data integrity throughout the flow
6. **Error Boundaries**: Comprehensive error handling at service and component levels
7. **Performance**: Lazy loading, OnPush change detection, and virtual scrolling for optimal performance
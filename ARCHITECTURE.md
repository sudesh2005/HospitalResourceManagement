# Hospital Resource Management System - Architecture

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT (Browser)                         │
│                     http://localhost:5173                        │
└───────────────────────────┬─────────────────────────────────────┘
                            │
                            │ HTTP/HTTPS
                            │ REST API Calls
                            │
┌───────────────────────────▼─────────────────────────────────────┐
│                    FRONTEND (React + Vite)                       │
├──────────────────────────────────────────────────────────────────┤
│  ┌────────────┐  ┌────────────┐  ┌────────────┐  ┌───────────┐ │
│  │   Pages    │  │ Components │  │   Store    │  │    API    │ │
│  │            │  │            │  │  (Zustand) │  │  Client   │ │
│  │ - Login    │  │ - Layout   │  │            │  │  (Axios)  │ │
│  │ - Dashboard│  │ - Cards    │  │ - Auth     │  │           │ │
│  │ - Patients │  │ - Tables   │  │            │  │           │ │
│  │ - Doctors  │  │ - Forms    │  │            │  │           │ │
│  │ - Beds     │  │ - Modals   │  │            │  │           │ │
│  │ - Appts    │  │            │  │            │  │           │ │
│  │ - Inventory│  │            │  │            │  │           │ │
│  │ - Equipment│  │            │  │            │  │           │ │
│  └────────────┘  └────────────┘  └────────────┘  └───────────┘ │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │           React Query (Data Fetching & Caching)            │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │     TailwindCSS + Framer Motion (Styling & Animation)      │ │
│  └────────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────┘
                            │
                            │ JWT Token
                            │ JSON Payload
                            │
┌───────────────────────────▼─────────────────────────────────────┐
│                   BACKEND (Node.js + Express)                    │
│                     http://localhost:5000                        │
├──────────────────────────────────────────────────────────────────┤
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                    Middleware Layer                         │ │
│  │  - CORS                                                     │ │
│  │  - Body Parser                                              │ │
│  │  - Authentication (JWT Verify)                              │ │
│  │  - Authorization (RBAC)                                     │ │
│  │  - Error Handling                                           │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                      API Routes                             │ │
│  │                                                             │ │
│  │  /api/auth          - Authentication & Registration        │ │
│  │  /api/users         - User Management                      │ │
│  │  /api/patients      - Patient CRUD + Admit/Discharge       │ │
│  │  /api/doctors       - Doctor CRUD + Schedules              │ │
│  │  /api/beds          - Bed Management + Assignment          │ │
│  │  /api/appointments  - Appointment Booking & Management     │ │
│  │  /api/inventory     - Stock Management + Alerts            │ │
│  │  /api/equipment     - Equipment Tracking + Maintenance     │ │
│  │  /api/dashboard     - Analytics & Statistics               │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                   Business Logic Layer                      │ │
│  │  - Input Validation                                         │ │
│  │  - Business Rules                                           │ │
│  │  - Data Transformation                                      │ │
│  │  - Activity Logging                                         │ │
│  └────────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────┘
                            │
                            │ Prisma ORM
                            │ Type-safe Queries
                            │
┌───────────────────────────▼─────────────────────────────────────┐
│                    DATABASE (SQLite)                             │
│                        dev.db                                    │
├──────────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐            │
│  │    User     │  │   Patient   │  │   Doctor    │            │
│  │             │  │             │  │             │            │
│  │ - id        │  │ - id        │  │ - id        │            │
│  │ - email     │  │ - name      │  │ - userId    │            │
│  │ - password  │  │ - phone     │  │ - special.  │            │
│  │ - name      │  │ - dob       │  │ - qual.     │            │
│  │ - role      │  │ - gender    │  │ - exp.      │            │
│  │ - phone     │  │ - blood     │  │ - fee       │            │
│  └─────────────┘  └─────────────┘  └─────────────┘            │
│                                                                  │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐            │
│  │     Bed     │  │ Appointment │  │  Inventory  │            │
│  │             │  │             │  │             │            │
│  │ - id        │  │ - id        │  │ - id        │            │
│  │ - bedNumber │  │ - patientId │  │ - name      │            │
│  │ - bedType   │  │ - doctorId  │  │ - category  │            │
│  │ - dept      │  │ - date      │  │ - quantity  │            │
│  │ - floor     │  │ - timeSlot  │  │ - minStock  │            │
│  │ - status    │  │ - status    │  │ - expiry    │            │
│  └─────────────┘  └─────────────┘  └─────────────┘            │
│                                                                  │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐            │
│  │  Equipment  │  │  Schedule   │  │ActivityLog  │            │
│  │             │  │             │  │             │            │
│  │ - id        │  │ - id        │  │ - id        │            │
│  │ - name      │  │ - doctorId  │  │ - userId    │            │
│  │ - type      │  │ - dayOfWeek │  │ - action    │            │
│  │ - serial    │  │ - startTime │  │ - entity    │            │
│  │ - status    │  │ - endTime   │  │ - desc      │            │
│  │ - location  │  │             │  │ - timestamp │            │
│  └─────────────┘  └─────────────┘  └─────────────┘            │
└──────────────────────────────────────────────────────────────────┘
```

## Data Flow

### 1. Authentication Flow
```
User Login → Frontend → POST /api/auth/login → Backend
                                                   ↓
                                            Verify Password
                                                   ↓
                                            Generate JWT
                                                   ↓
Frontend ← Token + User Data ← Response ← Backend
    ↓
Store in LocalStorage + Zustand
    ↓
Include in all subsequent requests
```

### 2. Protected Resource Access
```
User Action → Frontend → GET /api/patients → Backend
                                                 ↓
                                          Auth Middleware
                                                 ↓
                                          Verify JWT Token
                                                 ↓
                                          Check Role (RBAC)
                                                 ↓
                                          Query Database
                                                 ↓
Frontend ← JSON Data ← Response ← Backend
    ↓
React Query Cache
    ↓
Update UI
```

### 3. Create/Update Flow
```
User Form → Frontend → POST /api/patients → Backend
                                                ↓
                                         Validate Input
                                                ↓
                                         Create Record
                                                ↓
                                         Log Activity
                                                ↓
Frontend ← Success ← Response ← Backend
    ↓
Invalidate Cache
    ↓
Refetch Data
    ↓
Update UI
```

## Security Layers

1. **Frontend**
   - Protected Routes (React Router)
   - Role-based UI rendering
   - Token storage in LocalStorage
   - Automatic token injection

2. **Backend**
   - JWT verification middleware
   - Role-based access control (RBAC)
   - Password hashing (bcrypt)
   - Input validation
   - SQL injection prevention (Prisma)

3. **Database**
   - Prisma ORM (type-safe queries)
   - Cascade deletes
   - Unique constraints
   - Foreign key relationships

## Technology Stack Summary

| Layer      | Technology                          | Purpose                    |
|------------|-------------------------------------|----------------------------|
| Frontend   | React 19                            | UI Framework               |
|            | Vite                                | Build Tool                 |
|            | TailwindCSS                         | Styling                    |
|            | React Router DOM                    | Routing                    |
|            | TanStack Query                      | Data Fetching              |
|            | Zustand                             | State Management           |
|            | Framer Motion                       | Animations                 |
|            | Axios                               | HTTP Client                |
| Backend    | Node.js                             | Runtime                    |
|            | Express.js                          | Web Framework              |
|            | Prisma                              | ORM                        |
|            | JWT                                 | Authentication             |
|            | bcrypt                              | Password Hashing           |
| Database   | SQLite                              | Database (Dev)             |
|            | (PostgreSQL recommended for prod)   | Database (Production)      |

## Deployment Architecture (Production)

```
┌─────────────────────────────────────────────────────────────┐
│                    CDN (Cloudflare/AWS)                      │
│                  Static Assets (Images, CSS, JS)             │
└───────────────────────────┬─────────────────────────────────┘
                            │
┌───────────────────────────▼─────────────────────────────────┐
│              Frontend Hosting (Vercel/Netlify)               │
│                   React Production Build                     │
└───────────────────────────┬─────────────────────────────────┘
                            │
                            │ HTTPS
                            │
┌───────────────────────────▼─────────────────────────────────┐
│           Backend Hosting (Railway/Render/Heroku)            │
│                    Node.js + Express                         │
└───────────────────────────┬─────────────────────────────────┘
                            │
                            │ Prisma
                            │
┌───────────────────────────▼─────────────────────────────────┐
│        Database (PostgreSQL - Supabase/Railway/AWS)          │
│                   Production Database                        │
└──────────────────────────────────────────────────────────────┘
```

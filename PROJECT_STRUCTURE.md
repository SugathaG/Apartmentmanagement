# Project Structure

```
FSD_PRO/
│
├── 📁 backend/                          # Backend application
│   │
│   ├── 📁 models/                       # Database models (Mongoose schemas)
│   │   ├── Admin.js                     # Admin user model
│   │   ├── Apartment.js                 # Apartment unit model
│   │   ├── Resident.js                  # Resident user model
│   │   ├── Security.js                  # Security staff model
│   │   ├── MaintenanceRequest.js        # Maintenance ticket model
│   │   ├── Payment.js                   # Payment record model
│   │   └── VisitorRequest.js            # Visitor approval model
│   │
│   ├── 📁 routes/                       # API route handlers
│   │   ├── adminRoutes.js               # Admin authentication & operations
│   │   ├── apartmentRoutes.js           # Apartment CRUD operations
│   │   ├── residentRoutes.js            # Resident auth & management
│   │   ├── securityRoutes.js            # Security staff management
│   │   ├── maintenanceRoutes.js         # Maintenance request handling
│   │   ├── paymentRoutes.js             # Payment record management
│   │   └── visitorRoutes.js             # Visitor approval system
│   │
│   └── 📁 middleware/                   # Express middleware
│       └── auth.js                      # JWT authentication middleware
│
├── 📁 frontend/                         # Frontend application
│   │
│   ├── 📁 css/                          # Stylesheets
│   │   └── style.css                    # Main stylesheet (responsive design)
│   │
│   ├── 📁 js/                           # JavaScript files
│   │   └── utils.js                     # Utility functions (API calls, auth)
│   │
│   ├── 📁 pages/                        # HTML pages
│   │   ├── admin-dashboard.html         # Admin control panel
│   │   ├── resident-dashboard.html      # Resident portal
│   │   ├── resident-register.html       # Resident registration form
│   │   └── security-dashboard.html      # Security visitor management
│   │
│   └── index.html                       # Login page (entry point)
│
├── 📄 server.js                         # Express server configuration
├── 📄 setup.js                          # Initial admin account setup script
├── 📄 package.json                      # Node.js dependencies & scripts
├── 📄 .env                              # Environment variables (not in git)
├── 📄 .gitignore                        # Git ignore rules
│
└── 📁 Documentation/                    # Project documentation
    ├── README.md                        # Complete project guide
    ├── QUICKSTART.md                    # 5-minute setup guide
    ├── API_DOCUMENTATION.md             # API reference
    ├── PROJECT_SUMMARY.md               # Presentation summary
    ├── TROUBLESHOOTING.md               # Common issues & solutions
    └── PROJECT_STRUCTURE.md             # This file
```

---

## File Descriptions

### Backend Files

#### Models (Database Schemas)
- **Admin.js**: Stores admin credentials and profile
- **Apartment.js**: Apartment details (number, floor, type, status)
- **Resident.js**: Resident information linked to apartments
- **Security.js**: Security staff details and shift times
- **MaintenanceRequest.js**: Maintenance tickets with status tracking
- **Payment.js**: Payment records with history
- **VisitorRequest.js**: Visitor approval workflow data

#### Routes (API Endpoints)
- **adminRoutes.js**: Admin login and registration
- **apartmentRoutes.js**: CRUD operations for apartments
- **residentRoutes.js**: Resident auth, profile, and management
- **securityRoutes.js**: Security staff CRUD operations
- **maintenanceRoutes.js**: Maintenance request handling
- **paymentRoutes.js**: Payment record management
- **visitorRoutes.js**: Visitor registration and approval

#### Middleware
- **auth.js**: JWT token verification for protected routes

---

### Frontend Files

#### CSS
- **style.css**: Complete styling with:
  - Responsive grid layouts
  - Modern gradient designs
  - Card-based UI components
  - Modal dialogs
  - Toast notifications
  - Status badges
  - Form styling

#### JavaScript
- **utils.js**: Core utilities including:
  - API call wrapper
  - Authentication helpers
  - Token management
  - Notification system
  - Date formatting
  - User info storage

#### Pages
- **index.html**: Multi-role login page
- **resident-register.html**: Self-service registration
- **admin-dashboard.html**: Complete admin interface with:
  - Statistics dashboard
  - Apartment management
  - Resident management
  - Maintenance tracking
  - Payment records
  - Visitor logs
  - Security staff management

- **resident-dashboard.html**: Resident portal with:
  - Profile view
  - Maintenance requests
  - Payment history
  - Visitor approval interface
  - Visitor history

- **security-dashboard.html**: Security interface with:
  - Visitor registration
  - Approval status tracking
  - Check-in/check-out management
  - Visitor logs

---

### Root Files

#### Configuration
- **server.js**: Express server setup with:
  - Middleware configuration
  - Route mounting
  - Database connection
  - Static file serving

- **.env**: Environment variables:
  - PORT (server port)
  - MONGODB_URI (database connection)
  - JWT_SECRET (authentication secret)

- **package.json**: Project metadata and dependencies:
  - express (web framework)
  - mongoose (MongoDB ODM)
  - bcryptjs (password hashing)
  - jsonwebtoken (JWT auth)
  - cors (cross-origin requests)
  - dotenv (environment variables)

#### Setup
- **setup.js**: Automated admin account creation
- **.gitignore**: Excludes node_modules, .env, logs

---

## Data Flow

### Authentication Flow
```
User Login
    ↓
Frontend (index.html)
    ↓
API Call (utils.js)
    ↓
Route Handler (adminRoutes.js / residentRoutes.js / securityRoutes.js)
    ↓
Database Query (Model)
    ↓
Password Verification (bcrypt)
    ↓
JWT Token Generation
    ↓
Token Sent to Frontend
    ↓
Stored in localStorage
    ↓
Used for Subsequent Requests
```

### Visitor Approval Flow
```
Security Dashboard
    ↓
Register Visitor (POST /api/visitor)
    ↓
VisitorRequest Model (status: Pending)
    ↓
Resident Dashboard (Auto-refresh)
    ↓
Resident Sees Request
    ↓
Approve/Reject (PUT /api/visitor/:id/status)
    ↓
Update VisitorRequest Model
    ↓
Security Dashboard (Auto-refresh)
    ↓
Security Sees Approval
    ↓
Allow Entry / Record Checkout
```

### Maintenance Request Flow
```
Resident Dashboard
    ↓
Submit Request (POST /api/maintenance)
    ↓
MaintenanceRequest Model (status: Pending)
    ↓
Admin Dashboard
    ↓
View All Requests
    ↓
Update Status (PUT /api/maintenance/:id)
    ↓
Resident Sees Updated Status
```

---

## Technology Stack Details

### Frontend Technologies
- **HTML5**: Semantic markup, forms, tables
- **CSS3**: Flexbox, Grid, animations, gradients
- **JavaScript ES6+**: Async/await, arrow functions, modules

### Backend Technologies
- **Node.js**: JavaScript runtime
- **Express.js**: Web application framework
- **Mongoose**: MongoDB object modeling

### Database
- **MongoDB**: NoSQL document database
- **Collections**: 7 collections with relationships

### Security
- **bcryptjs**: Password hashing (10 rounds)
- **jsonwebtoken**: JWT token generation/verification
- **CORS**: Cross-origin resource sharing

---

## API Architecture

### RESTful Design
```
Resource-based URLs:
- /api/apartment
- /api/resident
- /api/maintenance
- /api/payment
- /api/visitor

HTTP Methods:
- GET: Retrieve data
- POST: Create new records
- PUT: Update existing records
- DELETE: Remove records

Status Codes:
- 200: Success
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 404: Not Found
- 500: Server Error
```

---

## Database Relationships

```
Apartment ←──┐
             │
             ├── Resident ←──┐
             │               │
             │               ├── MaintenanceRequest
             │               │
             │               ├── Payment
             │               │
             │               └── VisitorRequest ──→ Security
```

---

## Module Dependencies

### Admin Module Dependencies
- Apartment (manages)
- Resident (manages)
- Security (manages)
- MaintenanceRequest (views/updates)
- Payment (creates/views)
- VisitorRequest (views logs)

### Resident Module Dependencies
- Apartment (belongs to)
- MaintenanceRequest (creates/views)
- Payment (views)
- VisitorRequest (approves/rejects)

### Security Module Dependencies
- Resident (selects for visitor)
- VisitorRequest (creates/manages)

---

## Code Organization Principles

1. **Separation of Concerns**
   - Models: Data structure
   - Routes: Business logic
   - Middleware: Cross-cutting concerns
   - Frontend: User interface

2. **DRY (Don't Repeat Yourself)**
   - Utility functions in utils.js
   - Reusable middleware
   - Consistent API patterns

3. **Security First**
   - Password hashing
   - JWT authentication
   - Protected routes
   - Environment variables

4. **Clean Code**
   - Meaningful names
   - Comments where needed
   - Consistent formatting
   - Error handling

---

## Scalability Considerations

### Current Architecture Supports:
- Multiple apartments
- Unlimited residents
- Multiple security staff
- Concurrent visitor requests
- Real-time updates

### Future Enhancements:
- Microservices architecture
- Redis caching
- WebSocket for real-time
- Load balancing
- Database sharding

---

## Development Workflow

```
1. Setup Environment
   ├── Install Node.js
   ├── Install MongoDB
   └── Clone repository

2. Install Dependencies
   └── npm install

3. Configure Environment
   └── Edit .env file

4. Initialize Database
   └── node setup.js

5. Start Development
   ├── npm start (server)
   └── Open browser

6. Test Features
   ├── Admin functions
   ├── Resident functions
   └── Security functions

7. Deploy
   ├── Production environment
   ├── Environment variables
   └── Database backup
```

---

## File Size Overview

- **Backend Models**: ~1.5 KB each
- **Backend Routes**: ~2-4 KB each
- **Frontend CSS**: ~8 KB
- **Frontend JS**: ~3 KB
- **Frontend HTML**: ~5-15 KB each
- **Total Project**: ~100 KB (excluding node_modules)

---

## Lines of Code

- **Backend**: ~1000 lines
- **Frontend**: ~1500 lines
- **Documentation**: ~2000 lines
- **Total**: ~4500 lines

---

This structure ensures:
✅ Clean separation of concerns
✅ Easy maintenance
✅ Scalable architecture
✅ Clear organization
✅ Professional standards

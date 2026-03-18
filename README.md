# Smart Apartment Management System

A full-stack web application for managing apartment activities digitally with Admin, Resident, and Security modules.

## Technology Stack

- **Frontend**: HTML, CSS, JavaScript
- **Backend**: Node.js with Express.js
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: bcryptjs for password hashing

## Features

### Admin Module
- Login to the system
- Add, edit, and delete apartments
- Add and manage residents
- View maintenance requests
- Track payment records
- View visitor approval logs
- Manage security staff

### Resident Module
- Register and login
- View apartment details
- Submit maintenance requests
- View payment history
- Receive visitor entry requests from security
- Accept or reject visitor requests
- View visitor entry history

### Security Module (Visitor Approval System)
- Login to the system
- Register visitor details at the gate
- Select the resident being visited
- Send visitor entry request to resident
- Wait for resident approval
- Allow entry only if resident approves
- Record visitor check-in and check-out times

## Technology Stack

- **Frontend**: HTML, CSS, JavaScript
- **Backend**: Node.js with Express.js
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)

## Project Structure

```
FSD_PRO/
├── backend/
│   ├── models/
│   │   ├── Admin.js
│   │   ├── Apartment.js
│   │   ├── Resident.js
│   │   ├── Security.js
│   │   ├── MaintenanceRequest.js
│   │   ├── Payment.js
│   │   └── VisitorRequest.js
│   ├── routes/
│   │   ├── adminRoutes.js
│   │   ├── apartmentRoutes.js
│   │   ├── residentRoutes.js
│   │   ├── securityRoutes.js
│   │   ├── maintenanceRoutes.js
│   │   ├── paymentRoutes.js
│   │   └── visitorRoutes.js
│   └── middleware/
│       └── auth.js
├── frontend/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── utils.js
│   ├── pages/
│   │   ├── admin-dashboard.html
│   │   ├── resident-dashboard.html
│   │   ├── resident-register.html
│   │   └── security-dashboard.html
│   └── index.html
├── server.js
├── package.json
└── .env
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (installed and running)
- npm or yarn

### Step 1: Clone the Repository
```bash
git clone <repository-url>
cd FSD_PRO
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Environment Setup
Create a `.env` file in the root directory with the following variables:
```env
MONGODB_URI=mongodb://localhost:27017/smart-apartment
JWT_SECRET=your-secret-key-here
PORT=5000
```

### Step 4: Start MongoDB
Make sure MongoDB is running on your system:
```bash
# For Windows
net start MongoDB

# For macOS/Linux
sudo systemctl start mongod
# or
mongod
```

### Step 5: Start the Application
```bash
# For development
npm run dev

# For production
npm start
```

The application will be available at:
- Frontend: http://localhost:5000
- API: http://localhost:5000/api

## Registration & Login

### Resident Registration
Residents can register by clicking the "Register as Resident" button on the login page. Required fields:
- Full Name
- Phone Number
- Email Address
- Apartment Number (e.g., A-101)
- Floor Number (e.g., 1)
- Password

**Note**: Resident accounts require admin approval before login.

### Admin Login
- Email
- Password
- Admin ID (for identification)

### Security Staff Login
- Phone Number
- Password
- Security ID (for identification)

## Visitor Management System

### For Security Staff
1. **Register Visitor**: Enter visitor details and select the resident to visit
2. **Send Request**: System automatically sends notification to the resident
3. **Wait for Approval**: Real-time updates on approval status
4. **Check-in/Check-out**: Record entry and exit times

### For Residents
1. **Receive Notifications**: Real-time alerts for visitor requests
2. **Approve/Reject**: Accept or deny visitor entry requests
3. **View History**: Track all visitor entries and exits
4. **Manage Access**: Control who can visit your apartment

## Responsive Design
The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones
- Different screen sizes

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (v4 or higher)

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Configure Environment Variables
Edit the `.env` file with your configuration:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/apartment_management
JWT_SECRET=your_jwt_secret_key_here_change_in_production
```

### Step 3: Start MongoDB
Make sure MongoDB is running on your system:
```bash
# Windows
net start MongoDB

# Linux/Mac
sudo systemctl start mongod
```

### Step 4: Start the Server
```bash
npm start
```

The application will be available at `http://localhost:5000`

## Initial Setup

### 1. Create Admin Account
Use a tool like Postman or create a simple script to register the first admin:

**POST** `http://localhost:5000/api/admin/register`
```json
{
  "name": "Admin",
  "email": "admin@apartment.com",
  "password": "admin123"
}
```

### 2. Login as Admin
- Go to `http://localhost:5000`
- Select "Admin" role
- Email: `admin@apartment.com`
- Password: `admin123`

### 3. Add Apartments
- Navigate to Apartments section
- Add apartments (e.g., A101, A102, etc.)

### 4. Add Security Staff
- Navigate to Security Staff section
- Add security personnel with phone and password

### 5. Residents Can Register
- Residents can self-register from the login page
- They select their apartment during registration

## Usage Guide

### Admin Workflow
1. Login with admin credentials
2. Add apartments to the system
3. Add security staff
4. Monitor maintenance requests and update status
5. Add payment records for residents
6. View visitor logs

### Resident Workflow
1. Register with apartment details
2. Login to dashboard
3. Submit maintenance requests
4. View payment history
5. Receive visitor approval notifications
6. Approve/reject visitor entry requests
7. View visitor history

### Security Workflow
1. Login with phone and password
2. When visitor arrives, register their details
3. Select the resident they want to visit
4. Send approval request to resident
5. Wait for resident approval (auto-refreshes every 5 seconds)
6. Allow entry only if approved
7. Record check-out time when visitor leaves

## API Endpoints

### Admin Routes
- `POST /api/admin/register` - Register admin
- `POST /api/admin/login` - Admin login

### Apartment Routes
- `GET /api/apartment` - Get all apartments
- `POST /api/apartment` - Create apartment
- `PUT /api/apartment/:id` - Update apartment
- `DELETE /api/apartment/:id` - Delete apartment

### Resident Routes
- `POST /api/resident/register` - Register resident
- `POST /api/resident/login` - Resident login
- `GET /api/resident` - Get all residents
- `GET /api/resident/profile` - Get resident profile
- `PUT /api/resident/:id` - Update resident
- `DELETE /api/resident/:id` - Delete resident

### Security Routes
- `POST /api/security/login` - Security login
- `POST /api/security` - Create security staff
- `GET /api/security` - Get all security staff
- `DELETE /api/security/:id` - Delete security staff

### Maintenance Routes
- `POST /api/maintenance` - Create maintenance request
- `GET /api/maintenance` - Get all requests
- `GET /api/maintenance/my-requests` - Get resident's requests
- `PUT /api/maintenance/:id` - Update request status

### Payment Routes
- `POST /api/payment` - Create payment
- `GET /api/payment` - Get all payments
- `GET /api/payment/my-payments` - Get resident's payments
- `PUT /api/payment/:id` - Update payment

### Visitor Routes
- `POST /api/visitor` - Create visitor request
- `GET /api/visitor` - Get all visitors
- `GET /api/visitor/pending` - Get pending requests for resident
- `GET /api/visitor/my-visitors` - Get resident's visitor history
- `PUT /api/visitor/:id/status` - Update visitor status (approve/reject)
- `PUT /api/visitor/:id/checkout` - Record check-out time

## Database Collections

### Admin
- admin_id (ObjectId)
- name (String)
- email (String, unique)
- password (String, hashed)

### Apartment
- apartment_id (ObjectId)
- apartment_number (String, unique)
- floor (Number)
- type (String)
- status (Enum: Occupied/Vacant)

### Resident
- resident_id (ObjectId)
- name (String)
- phone (String)
- email (String, unique)
- apartment_id (Reference to Apartment)
- password (String, hashed)

### Security
- security_id (ObjectId)
- name (String)
- phone (String)
- shift_time (String)
- password (String, hashed)

### MaintenanceRequest
- request_id (ObjectId)
- resident_id (Reference to Resident)
- issue_type (String)
- description (String)
- status (Enum: Pending/In Progress/Completed)
- request_date (Date)

### Payment
- payment_id (ObjectId)
- resident_id (Reference to Resident)
- amount (Number)
- payment_date (Date)
- payment_method (String)
- status (Enum: Paid/Pending/Overdue)

### VisitorRequest
- visitor_id (ObjectId)
- visitor_name (String)
- phone (String)
- resident_id (Reference to Resident)
- security_id (Reference to Security)
- request_status (Enum: Pending/Approved/Rejected)
- check_in_time (Date)
- check_out_time (Date)

## Security Features

- Password hashing using bcryptjs
- JWT-based authentication
- Protected API routes with middleware
- Role-based access control
- Secure token storage in localStorage

## Key Features Highlights

1. **Real-time Visitor Approval**: Security staff can see approval status update in real-time
2. **Auto-refresh**: Dashboards auto-refresh to show latest data
3. **Responsive Design**: Clean and modern UI that works on all devices
4. **Notifications**: Toast notifications for all actions
5. **Status Badges**: Color-coded status indicators
6. **Complete CRUD**: Full create, read, update, delete operations

## Demo Credentials

After initial setup, you can create test accounts:

**Admin**
- Email: admin@apartment.com
- Password: admin123

**Resident** (Register from UI)
- Select any available apartment
- Create your own credentials

**Security** (Created by Admin)
- Phone: (as set by admin)
- Password: (as set by admin)

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check MONGODB_URI in .env file

### Port Already in Use
- Change PORT in .env file
- Or stop the process using port 5000

### CORS Issues
- CORS is enabled for all origins in development
- For production, configure specific origins

## Future Enhancements

- Email notifications for visitor requests
- SMS integration for security alerts
- Payment gateway integration
- Mobile app version
- Analytics dashboard
- Document management
- Community forum

## License

This project is created for educational purposes as a college project demonstration.

## Author

Created as a Full Stack Development Project

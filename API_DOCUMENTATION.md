# API Documentation

Base URL: `http://localhost:5000/api`

## Authentication

All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## Admin Endpoints

### Register Admin
**POST** `/admin/register`

Request Body:
```json
{
  "name": "Admin Name",
  "email": "admin@example.com",
  "password": "password123"
}
```

Response:
```json
{
  "message": "Admin created successfully"
}
```

### Admin Login
**POST** `/admin/login`

Request Body:
```json
{
  "email": "admin@example.com",
  "password": "password123"
}
```

Response:
```json
{
  "token": "jwt_token_here",
  "admin": {
    "id": "admin_id",
    "name": "Admin Name",
    "email": "admin@example.com"
  }
}
```

---

## Apartment Endpoints

### Get All Apartments
**GET** `/apartment`
- Requires: Authentication

### Get Single Apartment
**GET** `/apartment/:id`
- Requires: Authentication

### Create Apartment
**POST** `/apartment`
- Requires: Authentication

Request Body:
```json
{
  "apartment_number": "A101",
  "floor": 1,
  "type": "2BHK",
  "status": "Vacant"
}
```

### Update Apartment
**PUT** `/apartment/:id`
- Requires: Authentication

### Delete Apartment
**DELETE** `/apartment/:id`
- Requires: Authentication

---

## Resident Endpoints

### Register Resident
**POST** `/resident/register`

Request Body:
```json
{
  "name": "John Doe",
  "phone": "9876543210",
  "email": "john@example.com",
  "apartment_id": "apartment_object_id",
  "password": "password123"
}
```

### Resident Login
**POST** `/resident/login`

Request Body:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

Response:
```json
{
  "token": "jwt_token_here",
  "resident": {
    "id": "resident_id",
    "name": "John Doe",
    "email": "john@example.com",
    "apartment": {
      "apartment_number": "A101",
      "floor": 1
    }
  }
}
```

### Get All Residents
**GET** `/resident`
- Requires: Authentication (Admin)

### Get Resident Profile
**GET** `/resident/profile`
- Requires: Authentication (Resident)

### Update Resident
**PUT** `/resident/:id`
- Requires: Authentication (Admin)

### Delete Resident
**DELETE** `/resident/:id`
- Requires: Authentication (Admin)

---

## Security Endpoints

### Security Login
**POST** `/security/login`

Request Body:
```json
{
  "phone": "9876543210",
  "password": "password123"
}
```

Response:
```json
{
  "token": "jwt_token_here",
  "security": {
    "id": "security_id",
    "name": "Security Name",
    "phone": "9876543210"
  }
}
```

### Create Security Staff
**POST** `/security`
- Requires: Authentication (Admin)

Request Body:
```json
{
  "name": "Security Guard",
  "phone": "9876543210",
  "shift_time": "9AM-5PM",
  "password": "password123"
}
```

### Get All Security Staff
**GET** `/security`
- Requires: Authentication

### Delete Security Staff
**DELETE** `/security/:id`
- Requires: Authentication (Admin)

---

## Maintenance Endpoints

### Create Maintenance Request
**POST** `/maintenance`
- Requires: Authentication (Resident)

Request Body:
```json
{
  "issue_type": "Plumbing",
  "description": "Leaking tap in kitchen"
}
```

Note: `resident_id` is automatically set from the authenticated user.

### Get All Maintenance Requests
**GET** `/maintenance`
- Requires: Authentication (Admin)

### Get Resident's Maintenance Requests
**GET** `/maintenance/my-requests`
- Requires: Authentication (Resident)

### Update Maintenance Request
**PUT** `/maintenance/:id`
- Requires: Authentication (Admin)

Request Body:
```json
{
  "status": "In Progress"
}
```

Status options: `Pending`, `In Progress`, `Completed`

---

## Payment Endpoints

### Create Payment
**POST** `/payment`
- Requires: Authentication (Admin)

Request Body:
```json
{
  "resident_id": "resident_object_id",
  "amount": 5000,
  "payment_method": "Online",
  "status": "Paid"
}
```

### Get All Payments
**GET** `/payment`
- Requires: Authentication (Admin)

### Get Resident's Payment History
**GET** `/payment/my-payments`
- Requires: Authentication (Resident)

### Update Payment
**PUT** `/payment/:id`
- Requires: Authentication (Admin)

---

## Visitor Endpoints

### Create Visitor Request
**POST** `/visitor`
- Requires: Authentication (Security)

Request Body:
```json
{
  "visitor_name": "Jane Smith",
  "phone": "9876543210",
  "resident_id": "resident_object_id"
}
```

Note: `security_id` is automatically set from the authenticated user.

Response:
```json
{
  "_id": "visitor_id",
  "visitor_name": "Jane Smith",
  "phone": "9876543210",
  "resident_id": "resident_object_id",
  "security_id": "security_object_id",
  "request_status": "Pending",
  "check_in_time": "2024-01-15T10:30:00.000Z"
}
```

### Get All Visitor Requests
**GET** `/visitor`
- Requires: Authentication

### Get Pending Visitor Requests (for Resident)
**GET** `/visitor/pending`
- Requires: Authentication (Resident)

Returns only pending requests for the authenticated resident.

### Get Visitor History (for Resident)
**GET** `/visitor/my-visitors`
- Requires: Authentication (Resident)

### Update Visitor Status (Approve/Reject)
**PUT** `/visitor/:id/status`
- Requires: Authentication (Resident)

Request Body:
```json
{
  "request_status": "Approved"
}
```

Status options: `Approved`, `Rejected`

### Update Check-out Time
**PUT** `/visitor/:id/checkout`
- Requires: Authentication (Security)

Automatically sets `check_out_time` to current timestamp.

---

## Error Responses

All endpoints return appropriate HTTP status codes:

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Internal Server Error

Error Response Format:
```json
{
  "message": "Error message here"
}
```

---

## Data Models

### Admin
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  createdAt: Date,
  updatedAt: Date
}
```

### Apartment
```javascript
{
  _id: ObjectId,
  apartment_number: String (unique),
  floor: Number,
  type: String,
  status: String (Occupied/Vacant),
  createdAt: Date,
  updatedAt: Date
}
```

### Resident
```javascript
{
  _id: ObjectId,
  name: String,
  phone: String,
  email: String (unique),
  apartment_id: ObjectId (ref: Apartment),
  password: String (hashed),
  createdAt: Date,
  updatedAt: Date
}
```

### Security
```javascript
{
  _id: ObjectId,
  name: String,
  phone: String,
  shift_time: String,
  password: String (hashed),
  createdAt: Date,
  updatedAt: Date
}
```

### MaintenanceRequest
```javascript
{
  _id: ObjectId,
  resident_id: ObjectId (ref: Resident),
  issue_type: String,
  description: String,
  status: String (Pending/In Progress/Completed),
  request_date: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Payment
```javascript
{
  _id: ObjectId,
  resident_id: ObjectId (ref: Resident),
  amount: Number,
  payment_date: Date,
  payment_method: String,
  status: String (Paid/Pending/Overdue),
  createdAt: Date,
  updatedAt: Date
}
```

### VisitorRequest
```javascript
{
  _id: ObjectId,
  visitor_name: String,
  phone: String,
  resident_id: ObjectId (ref: Resident),
  security_id: ObjectId (ref: Security),
  request_status: String (Pending/Approved/Rejected),
  check_in_time: Date,
  check_out_time: Date,
  createdAt: Date,
  updatedAt: Date
}
```

---

## Testing with Postman

1. Import the endpoints into Postman
2. Create an environment with `baseUrl = http://localhost:5000/api`
3. After login, save the token in environment variables
4. Use `{{token}}` in Authorization header for protected routes

Example Authorization Header:
```
Authorization: Bearer {{token}}
```

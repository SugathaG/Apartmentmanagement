# Quick Start Guide

## Setup in 5 Minutes

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start MongoDB
Make sure MongoDB is running on your system.

**Windows:**
```bash
net start MongoDB
```

**Linux/Mac:**
```bash
sudo systemctl start mongod
```

### Step 3: Create Admin Account
```bash
node setup.js
```

This will create an admin account with:
- Email: admin@apartment.com
- Password: admin123

### Step 4: Start the Server
```bash
npm start
```

### Step 5: Open Browser
Go to: `http://localhost:5000`

## First Time Usage

### As Admin:
1. Login with admin credentials
2. Go to "Apartments" section
3. Add some apartments (e.g., A101, A102, B201, etc.)
4. Go to "Security Staff" section
5. Add security personnel:
   - Name: Security Guard
   - Phone: 9876543210
   - Shift: 9AM-5PM
   - Password: security123

### As Resident:
1. Click "Register as Resident" on login page
2. Fill in your details
3. Select an apartment
4. Create password
5. Login and explore features

### As Security:
1. Login with security credentials (phone: 9876543210, password: security123)
2. Register a visitor
3. Select resident to visit
4. Wait for resident approval

## Testing the Visitor Approval System

1. **Security**: Register a visitor for a specific resident
2. **Resident**: Login and check "Visitor Requests" section
3. **Resident**: Approve or reject the visitor
4. **Security**: See the approval status update automatically
5. **Security**: If approved, allow entry and later mark check-out

## Common Issues

**MongoDB not connecting?**
- Check if MongoDB service is running
- Verify MONGODB_URI in .env file

**Port 5000 already in use?**
- Change PORT in .env file to another port (e.g., 3000)

**Can't login?**
- Make sure you ran `node setup.js` to create admin account
- Check if server is running

## Demo Flow

1. **Admin** adds apartments and security staff
2. **Resident** registers and submits maintenance request
3. **Admin** views and updates maintenance request status
4. **Security** registers visitor for a resident
5. **Resident** receives notification and approves visitor
6. **Security** allows entry and records check-out

Enjoy your Smart Apartment Management System! 🏢

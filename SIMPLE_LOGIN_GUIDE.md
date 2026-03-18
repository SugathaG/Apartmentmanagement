# Simple Login Guide

## Step 1: Start the Application

```bash
npm install
npm start
```

## Step 2: Open Browser

Go to: **http://localhost:5000**

---

## How to Create Account & Login

### For Admin:

**Create Account:**
1. Click "Admin" button
2. Click "Create Account"
3. Enter:
   - Name: Admin
   - Email: admin@test.com
   - Password: admin123
4. Click "Register"

**Login:**
1. Select "Admin"
2. Email: admin@test.com
3. Password: admin123
4. Click "Login"

---

### For Resident:

**Create Account:**
1. Click "Resident" button
2. Click "Create Account"
3. Enter:
   - Name: John Doe
   - Phone: 9876543210
   - Email: john@test.com
   - Apartment: A-101
   - Floor: 1
   - Password: john123
4. Click "Register"

**Login:**
1. Select "Resident"
2. Email: john@test.com
3. Password: john123
4. Click "Login"

---

### For Security:

**Create Account:**
1. Click "Security" button
2. Click "Create Account"
3. Enter:
   - Name: Security Guard
   - Phone: 9999999999
   - Shift: 9AM-5PM
   - Password: security123
4. Click "Register"

**Login:**
1. Select "Security"
2. Phone: 9999999999
3. Password: security123
4. Click "Login"

---

## Troubleshooting

**"Registration failed" message?**
- Make sure MongoDB is running: `net start MongoDB`
- Make sure server is running: `npm start`

**"Login failed" message?**
- Check you registered first
- Check email/phone and password are correct
- Make sure you selected the correct role

**Server not starting?**
- Run: `npm install`
- Check MongoDB is installed and running

---

## Quick Test

1. Register as Admin
2. Register as Resident
3. Register as Security
4. Login with each account
5. Test the dashboards

**That's it! Simple and easy!** 🎉

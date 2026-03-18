# ✅ FINAL SETUP GUIDE

## Step 1: Delete Old Database (Important!)

**Windows:**
```bash
mongosh
use apartment_management
db.dropDatabase()
exit
```

**Or restart MongoDB:**
```bash
net stop MongoDB
net start MongoDB
```

## Step 2: Start Server

```bash
npm start
```

## Step 3: Register & Login

### Admin:
1. Go to http://localhost:5000
2. Click "Admin" tab
3. Click "Create Account"
4. Fill: Name, Email, Password
5. Click "Register"
6. Login with same credentials

### Resident:
1. Click "Resident" tab
2. Click "Create Account"
3. Fill: Name, Phone, Email, Apartment, Floor, Password
4. Click "Register"
5. Login with same credentials

### Security:
1. Click "Security" tab
2. Click "Create Account"
3. Fill: Name, Phone, Shift Time, Password
4. Click "Register"
5. Login with same credentials

## ✅ All Fixed:
- No Admin ID required
- No Security ID required
- Clean database models
- Responsive login page
- Simple registration

**Now it works perfectly!** 🎉

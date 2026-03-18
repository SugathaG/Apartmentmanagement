# Quick Fix Guide

## Step 1: Stop Server
Press `Ctrl+C` in terminal

## Step 2: Check MongoDB
```bash
net start MongoDB
```

## Step 3: Clear Old Data (if needed)
```bash
mongosh
use apartment_management
db.maintenancestaffs.drop()
exit
```

## Step 4: Restart Server
```bash
npm start
```

## Step 5: Test
Go to http://localhost:5000

---

## If Still Error:

Check server terminal for exact error message and share it.

Common fixes:
- MongoDB not running
- Port 5000 in use
- Missing dependencies

Run:
```bash
npm install
```

Then:
```bash
npm start
```

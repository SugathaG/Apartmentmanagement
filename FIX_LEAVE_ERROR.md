# Fix Leave Request Error

## The Problem:
Server needs to be restarted to load new routes.

## Solution:

### Step 1: Stop Server
Press `Ctrl+C` in the terminal where server is running

### Step 2: Start Server
```bash
npm start
```

### Step 3: Test
1. Login as Security or Maintenance staff
2. Click "Leave Request"
3. Click "Request Leave"
4. Fill form and submit

## If Still Error:

Check server terminal for errors. The routes are:
- `/api/leave` - POST (create leave)
- `/api/leave/my-leaves` - GET (view my leaves)

Make sure you see:
```
Server running on port 5000
MongoDB Connected
```

Then try again!

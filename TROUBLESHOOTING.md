# Troubleshooting Guide

## Common Issues and Solutions

---

## 1. MongoDB Connection Issues

### Problem: "MongoDB Error: connect ECONNREFUSED"

**Cause:** MongoDB service is not running

**Solutions:**

**Windows:**
```bash
# Start MongoDB service
net start MongoDB

# Check if MongoDB is running
tasklist | findstr mongod
```

**Linux/Mac:**
```bash
# Start MongoDB
sudo systemctl start mongod

# Check status
sudo systemctl status mongod

# Enable auto-start on boot
sudo systemctl enable mongod
```

**Alternative:** Check if MongoDB is installed
```bash
mongod --version
```

---

## 2. Port Already in Use

### Problem: "Error: listen EADDRINUSE: address already in use :::5000"

**Cause:** Another application is using port 5000

**Solution 1:** Change the port in `.env` file
```
PORT=3000
```

**Solution 2:** Kill the process using port 5000

**Windows:**
```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

**Linux/Mac:**
```bash
# Find and kill process
lsof -ti:5000 | xargs kill -9
```

---

## 3. Module Not Found Errors

### Problem: "Error: Cannot find module 'express'"

**Cause:** Dependencies not installed

**Solution:**
```bash
# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall dependencies
npm install
```

---

## 4. JWT Token Issues

### Problem: "Token is not valid" or "No token, authorization denied"

**Cause:** Token expired or not properly stored

**Solutions:**

1. **Clear browser storage and login again:**
   - Open browser console (F12)
   - Go to Application/Storage tab
   - Clear localStorage
   - Login again

2. **Check token expiration:**
   - Tokens expire after 24 hours
   - Login again to get a new token

3. **Verify JWT_SECRET in .env:**
   - Make sure JWT_SECRET is set
   - Restart server after changing .env

---

## 5. CORS Errors

### Problem: "Access to fetch has been blocked by CORS policy"

**Cause:** CORS not properly configured

**Solution:** Already configured in server.js, but if issue persists:

```javascript
// In server.js, update CORS configuration
app.use(cors({
  origin: 'http://localhost:5000',
  credentials: true
}));
```

---

## 6. Admin Account Not Created

### Problem: Cannot login as admin

**Solutions:**

**Option 1:** Run setup script
```bash
node setup.js
```

**Option 2:** Create admin manually using Postman/curl
```bash
curl -X POST http://localhost:5000/api/admin/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin",
    "email": "admin@apartment.com",
    "password": "admin123"
  }'
```

**Option 3:** Use MongoDB Compass
- Connect to database
- Create document in 'admins' collection
- Hash password using bcrypt (10 rounds)

---

## 7. Visitor Approval Not Working

### Problem: Resident not receiving visitor requests

**Possible Causes & Solutions:**

1. **Wrong resident selected:**
   - Verify correct resident is selected in security dashboard
   - Check resident_id in visitor request

2. **Not logged in as correct resident:**
   - Ensure logged in as the resident being visited
   - Check user info in localStorage

3. **Auto-refresh not working:**
   - Manually refresh the page
   - Check browser console for errors

---

## 8. Database Connection String Issues

### Problem: "MongoParseError: Invalid connection string"

**Solution:** Check MONGODB_URI in .env file

**Correct formats:**
```
# Local MongoDB
MONGODB_URI=mongodb://localhost:27017/apartment_management

# MongoDB with authentication
MONGODB_URI=mongodb://username:password@localhost:27017/apartment_management

# MongoDB Atlas
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/apartment_management
```

---

## 9. Frontend Not Loading

### Problem: Blank page or 404 errors

**Solutions:**

1. **Check server is running:**
   ```bash
   npm start
   ```

2. **Verify file paths:**
   - Check if all HTML files are in correct locations
   - Verify CSS and JS paths in HTML files

3. **Clear browser cache:**
   - Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
   - Or clear browser cache completely

4. **Check browser console:**
   - Open DevTools (F12)
   - Look for error messages
   - Check Network tab for failed requests

---

## 10. Password Not Working

### Problem: "Invalid credentials" error

**Solutions:**

1. **Verify password:**
   - Passwords are case-sensitive
   - Check for extra spaces

2. **Reset password:**
   - For admin: Run setup.js again
   - For resident: Admin needs to delete and recreate
   - For security: Admin needs to delete and recreate

3. **Check user exists:**
   - Use MongoDB Compass to verify user in database
   - Check email/phone is correct

---

## 11. Maintenance Request Not Showing

### Problem: Submitted requests not visible

**Solutions:**

1. **Check authentication:**
   - Ensure logged in with correct account
   - Verify token is valid

2. **Refresh the page:**
   - Click on Maintenance section again
   - Or refresh browser

3. **Check database:**
   - Use MongoDB Compass
   - Verify request was created
   - Check resident_id matches

---

## 12. Payment History Empty

### Problem: No payments showing for resident

**Cause:** Admin hasn't added payment records yet

**Solution:**
- Admin needs to add payment records
- Go to Admin Dashboard → Payments → Add Payment
- Select resident and add payment details

---

## 13. Security Staff Cannot Login

### Problem: "Invalid credentials" for security

**Common Mistakes:**

1. **Using email instead of phone:**
   - Security login uses PHONE number, not email
   - Use the phone number set by admin

2. **Wrong password:**
   - Use password set by admin during creation
   - Passwords are case-sensitive

---

## 14. Apartment Not Showing in Registration

### Problem: No apartments available during resident registration

**Cause:** Admin hasn't added apartments yet

**Solution:**
1. Login as admin
2. Go to Apartments section
3. Add apartments before residents register

---

## 15. Auto-refresh Not Working

### Problem: Data not updating automatically

**Solutions:**

1. **Manual refresh:**
   - Click on the section again
   - Or refresh browser (F5)

2. **Check browser console:**
   - Look for JavaScript errors
   - Check if API calls are failing

3. **Disable browser extensions:**
   - Some ad blockers may interfere
   - Try in incognito mode

---

## 16. Environment Variables Not Loading

### Problem: Server crashes with undefined variables

**Solution:**

1. **Check .env file exists:**
   ```bash
   # Windows
   dir .env
   
   # Linux/Mac
   ls -la .env
   ```

2. **Verify .env content:**
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/apartment_management
   JWT_SECRET=your_jwt_secret_key_here
   ```

3. **Restart server:**
   - Stop server (Ctrl+C)
   - Start again: `npm start`

---

## 17. API Calls Failing

### Problem: "Failed to fetch" or network errors

**Debugging Steps:**

1. **Check server is running:**
   - Look for "Server running on port 5000" message
   - Try accessing http://localhost:5000

2. **Verify API URL:**
   - Check utils.js has correct API_URL
   - Should be: `http://localhost:5000/api`

3. **Check browser console:**
   - Open DevTools (F12)
   - Go to Network tab
   - See which API calls are failing

4. **Test with Postman:**
   - Try API calls directly
   - Verify endpoints are working

---

## 18. Modal Not Closing

### Problem: Modal stays open after submission

**Solution:**
- Click the X button
- Or click outside the modal
- Or refresh the page

**If persists:**
- Check browser console for errors
- Clear browser cache

---

## 19. Data Not Persisting

### Problem: Data disappears after server restart

**Cause:** MongoDB not properly saving data

**Solutions:**

1. **Check MongoDB is running:**
   ```bash
   # Windows
   net start MongoDB
   
   # Linux/Mac
   sudo systemctl status mongod
   ```

2. **Verify database connection:**
   - Check server logs for "MongoDB Connected"
   - If not, check MONGODB_URI

3. **Check disk space:**
   - MongoDB needs disk space to write data
   - Ensure sufficient space available

---

## 20. Performance Issues

### Problem: Application running slowly

**Solutions:**

1. **Check MongoDB indexes:**
   - Indexes improve query performance
   - Already set on unique fields

2. **Reduce auto-refresh frequency:**
   - Edit dashboard files
   - Increase setInterval time (currently 5-10 seconds)

3. **Clear browser cache:**
   - Old cached files may cause issues

4. **Check system resources:**
   - MongoDB and Node.js need adequate RAM
   - Close unnecessary applications

---

## Getting Help

If issues persist:

1. **Check server logs:**
   - Look at terminal where server is running
   - Note any error messages

2. **Check browser console:**
   - Open DevTools (F12)
   - Look for JavaScript errors

3. **Verify all files exist:**
   - Check project structure matches documentation
   - Ensure no files are missing

4. **Start fresh:**
   ```bash
   # Stop server
   # Delete node_modules
   rm -rf node_modules
   
   # Reinstall
   npm install
   
   # Restart
   npm start
   ```

---

## Quick Diagnostic Checklist

- [ ] MongoDB is running
- [ ] Server is running (npm start)
- [ ] .env file exists and is configured
- [ ] Dependencies installed (node_modules exists)
- [ ] Admin account created (node setup.js)
- [ ] Browser console shows no errors
- [ ] Correct port (default 5000)
- [ ] Token is valid (not expired)
- [ ] Correct user credentials
- [ ] Database has data

---

## Still Having Issues?

1. Review README.md for setup instructions
2. Check API_DOCUMENTATION.md for API details
3. Follow QUICKSTART.md step by step
4. Verify all prerequisites are installed
5. Try the demo flow in PROJECT_SUMMARY.md

---

**Remember:** Most issues are due to:
- MongoDB not running
- Dependencies not installed
- Wrong credentials
- Expired tokens
- Port conflicts

Always check these first! 🔍

# QUICK FIX FOR INDEX ERROR

## Run this command:

```bash
node cleanup-db.js
```

Then:

```bash
npm start
```

Now register and login will work!

---

## Alternative (Manual Fix):

Open MongoDB shell:
```bash
mongosh
```

Run these commands:
```javascript
use apartment_management
db.admins.dropIndex("adminId_1")
db.admins.deleteMany({})
exit
```

Then start server:
```bash
npm start
```

**Done! Now you can register.** ✅

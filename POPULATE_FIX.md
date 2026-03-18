# Fixed Populate Error

## What was fixed:
- Removed `apartment_id` populate from resident routes
- Updated visitor routes to use `apartmentNumber` instead

## Restart server:
```bash
npm start
```

Now refresh should work without errors!

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('frontend'));

// Database Connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log('MongoDB Error:', err));

// Routes
app.use('/api/admin', require('./backend/routes/adminRoutes'));
app.use('/api/resident', require('./backend/routes/residentRoutes'));
app.use('/api/security', require('./backend/routes/securityRoutes'));
app.use('/api/maintenance-staff', require('./backend/routes/maintenanceStaffRoutes'));
app.use('/api/apartment', require('./backend/routes/apartmentRoutes'));
app.use('/api/maintenance', require('./backend/routes/maintenanceRoutes'));
app.use('/api/payment', require('./backend/routes/paymentRoutes'));
app.use('/api/visitor', require('./backend/routes/visitorRoutes'));
app.use('/api/notification', require('./backend/routes/notificationRoutes'));
app.use('/api/leave', require('./backend/routes/leaveRoutes'));
app.use('/api/bill', require('./backend/routes/billRoutes'));
app.use('/api/amenity', require('./backend/routes/amenityRoutes'));

// Serve Frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'frontend', 'index.html'));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

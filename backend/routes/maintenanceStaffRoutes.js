const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const MaintenanceStaff = require('../models/MaintenanceStaff');
const auth = require('../middleware/auth');

// Maintenance Staff Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const staff = await MaintenanceStaff.findOne({ email });
    
    if (!staff) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, staff.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: staff._id, role: 'maintenance' }, process.env.JWT_SECRET, { expiresIn: '24h' });
    res.json({ 
      token, 
      maintenance: { 
        id: staff._id, 
        _id: staff._id,
        name: staff.name, 
        email: staff.email, 
        phone: staff.phone,
        floorNumber: staff.floorNumber 
      } 
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Maintenance Staff Register
router.post('/register', async (req, res) => {
  try {
    const { name, phone, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const staff = new MaintenanceStaff({ name, phone, email, password: hashedPassword });
    await staff.save();
    res.status(201).json({ message: 'Registration successful. Admin will assign your floor.' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all maintenance staff
router.get('/', auth, async (req, res) => {
  try {
    const staff = await MaintenanceStaff.find().select('-password');
    res.json(staff);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get maintenance staff profile
router.get('/profile', auth, async (req, res) => {
  try {
    const staff = await MaintenanceStaff.findById(req.user.id).select('-password');
    res.json(staff);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update maintenance staff (Admin assigns floor)
router.put('/:id', auth, async (req, res) => {
  try {
    const staff = await MaintenanceStaff.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(staff);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete maintenance staff
router.delete('/:id', auth, async (req, res) => {
  try {
    await MaintenanceStaff.findByIdAndDelete(req.params.id);
    res.json({ message: 'Maintenance staff deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

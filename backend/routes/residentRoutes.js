const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Resident = require('../models/Resident');
const auth = require('../middleware/auth');

// Resident Register
router.post('/register', async (req, res) => {
  try {
    const { name, phone, email, apartmentNumber, floorNumber, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const resident = new Resident({ 
      name, 
      phone, 
      email, 
      apartmentNumber, 
      floorNumber, 
      password: hashedPassword
    });
    await resident.save();
    res.status(201).json({ message: 'Resident registered successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Resident Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const resident = await Resident.findOne({ email });
    
    if (!resident) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, resident.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: resident._id, role: 'resident' }, process.env.JWT_SECRET, { expiresIn: '24h' });
    res.json({ 
      token, 
      resident: { 
        id: resident._id, 
        name: resident.name, 
        email: resident.email, 
        apartmentNumber: resident.apartmentNumber,
        floorNumber: resident.floorNumber
      } 
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all residents (Admin)
router.get('/', auth, async (req, res) => {
  try {
    const residents = await Resident.find();
    res.json(residents);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get resident profile
router.get('/profile', auth, async (req, res) => {
  try {
    const resident = await Resident.findById(req.user.id);
    res.json(resident);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update resident
router.put('/:id', auth, async (req, res) => {
  try {
    const resident = await Resident.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(resident);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete resident
router.delete('/:id', auth, async (req, res) => {
  try {
    await Resident.findByIdAndDelete(req.params.id);
    res.json({ message: 'Resident deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

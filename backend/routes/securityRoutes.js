const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Security = require('../models/Security');
const auth = require('../middleware/auth');

// Security Login
router.post('/login', async (req, res) => {
  try {
    const { phone, password } = req.body;
    const security = await Security.findOne({ phone });
    
    if (!security) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, security.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: security._id, role: 'security' }, process.env.JWT_SECRET, { expiresIn: '24h' });
    res.json({ 
      token, 
      security: { 
        id: security._id, 
        _id: security._id,
        name: security.name, 
        phone: security.phone,
        shift_time: security.shift_time,
        gate_number: security.gate_number
      } 
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create security staff
router.post('/register', async (req, res) => {
  try {
    const { name, phone, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const security = new Security({ 
      name, 
      phone, 
      password: hashedPassword 
    });
    await security.save();
    res.status(201).json({ message: 'Security staff registered successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create security staff (Admin)
router.post('/', auth, async (req, res) => {
  try {
    const { name, phone, shift_time, gate_number, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const security = new Security({ name, phone, shift_time, gate_number, password: hashedPassword });
    await security.save();
    res.status(201).json(security);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all security staff
router.get('/', auth, async (req, res) => {
  try {
    const security = await Security.find().select('-password');
    res.json(security);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get security profile
router.get('/profile', auth, async (req, res) => {
  try {
    const security = await Security.findById(req.user.id).select('-password');
    res.json(security);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete security staff
router.delete('/:id', auth, async (req, res) => {
  try {
    await Security.findByIdAndDelete(req.params.id);
    res.json({ message: 'Security staff deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update security staff
router.put('/:id', auth, async (req, res) => {
  try {
    const security = await Security.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(security);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

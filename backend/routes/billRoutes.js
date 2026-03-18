const express = require('express');
const router = express.Router();
const Bill = require('../models/Bill');
const auth = require('../middleware/auth');

// Create bill (Maintenance staff)
router.post('/', auth, async (req, res) => {
  try {
    const bill = new Bill(req.body);
    await bill.save();
    res.status(201).json(bill);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all bills (Admin)
router.get('/', auth, async (req, res) => {
  try {
    const bills = await Bill.find().populate('residentId', 'name email');
    res.json(bills);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get my bills (Resident)
router.get('/my-bills', auth, async (req, res) => {
  try {
    const bills = await Bill.find({ residentId: req.user.id });
    res.json(bills);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update bill status
router.put('/:id', auth, async (req, res) => {
  try {
    const bill = await Bill.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(bill);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

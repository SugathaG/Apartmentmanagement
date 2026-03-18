const express = require('express');
const router = express.Router();
const Payment = require('../models/Payment');
const auth = require('../middleware/auth');

// Create payment
router.post('/', auth, async (req, res) => {
  try {
    const payment = new Payment(req.body);
    await payment.save();
    res.status(201).json(payment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all payments
router.get('/', auth, async (req, res) => {
  try {
    const payments = await Payment.find().populate('resident_id', 'name email');
    res.json(payments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get resident's payment history
router.get('/my-payments', auth, async (req, res) => {
  try {
    const payments = await Payment.find({ resident_id: req.user.id });
    res.json(payments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update payment
router.put('/:id', auth, async (req, res) => {
  try {
    const payment = await Payment.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(payment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

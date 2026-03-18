const express = require('express');
const router = express.Router();
const AmenityBooking = require('../models/AmenityBooking');
const auth = require('../middleware/auth');

// Create booking (Resident)
router.post('/', auth, async (req, res) => {
  try {
    const booking = new AmenityBooking(req.body);
    await booking.save();
    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all bookings (Admin)
router.get('/', auth, async (req, res) => {
  try {
    const bookings = await AmenityBooking.find().populate('residentId', 'name email').sort({ bookingDate: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get my bookings (Resident)
router.get('/my-bookings', auth, async (req, res) => {
  try {
    const bookings = await AmenityBooking.find({ residentId: req.user.id }).sort({ bookingDate: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update booking status (Admin)
router.put('/:id', auth, async (req, res) => {
  try {
    const booking = await AmenityBooking.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete booking
router.delete('/:id', auth, async (req, res) => {
  try {
    await AmenityBooking.findByIdAndDelete(req.params.id);
    res.json({ message: 'Booking deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

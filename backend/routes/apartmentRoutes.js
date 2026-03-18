const express = require('express');
const router = express.Router();
const Apartment = require('../models/Apartment');
const auth = require('../middleware/auth');

// Get all apartments
router.get('/', auth, async (req, res) => {
  try {
    const apartments = await Apartment.find();
    res.json(apartments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get single apartment
router.get('/:id', auth, async (req, res) => {
  try {
    const apartment = await Apartment.findById(req.params.id);
    res.json(apartment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create apartment
router.post('/', auth, async (req, res) => {
  try {
    const apartment = new Apartment(req.body);
    await apartment.save();
    res.status(201).json(apartment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update apartment
router.put('/:id', auth, async (req, res) => {
  try {
    const apartment = await Apartment.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(apartment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete apartment
router.delete('/:id', auth, async (req, res) => {
  try {
    await Apartment.findByIdAndDelete(req.params.id);
    res.json({ message: 'Apartment deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

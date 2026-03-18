const express = require('express');
const router = express.Router();
const MaintenanceRequest = require('../models/MaintenanceRequest');
const auth = require('../middleware/auth');

// Create maintenance request
router.post('/', auth, async (req, res) => {
  try {
    const maintenance = new MaintenanceRequest({
      ...req.body,
      resident_id: req.user.id
    });
    await maintenance.save();
    res.status(201).json(maintenance);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all maintenance requests
router.get('/', auth, async (req, res) => {
  try {
    const requests = await MaintenanceRequest.find().populate('resident_id', 'name email apartmentNumber floorNumber');
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get resident's maintenance requests
router.get('/my-requests', auth, async (req, res) => {
  try {
    const requests = await MaintenanceRequest.find({ resident_id: req.user.id });
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update maintenance request status
router.put('/:id', auth, async (req, res) => {
  try {
    const maintenance = await MaintenanceRequest.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(maintenance);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Rate maintenance staff
router.put('/:id/rate', auth, async (req, res) => {
  try {
    const { rating, feedback } = req.body;
    const maintenance = await MaintenanceRequest.findByIdAndUpdate(
      req.params.id,
      { rating, feedback },
      { new: true }
    );
    res.json(maintenance);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

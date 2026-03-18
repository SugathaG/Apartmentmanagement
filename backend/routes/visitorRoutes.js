const express = require('express');
const router = express.Router();
const VisitorRequest = require('../models/VisitorRequest');
const auth = require('../middleware/auth');

// Create visitor request (Security)
router.post('/', auth, async (req, res) => {
  try {
    const visitor = new VisitorRequest({
      ...req.body,
      security_id: req.user.id
    });
    await visitor.save();
    res.status(201).json(visitor);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all visitor requests
router.get('/', auth, async (req, res) => {
  try {
    const visitors = await VisitorRequest.find()
      .populate('resident_id', 'name apartmentNumber')
      .populate('security_id', 'name');
    res.json(visitors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get pending visitor requests for resident
router.get('/pending', auth, async (req, res) => {
  try {
    const visitors = await VisitorRequest.find({ 
      resident_id: req.user.id, 
      request_status: 'Pending' 
    }).populate('security_id', 'name');
    res.json(visitors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get visitor history for resident
router.get('/my-visitors', auth, async (req, res) => {
  try {
    const visitors = await VisitorRequest.find({ resident_id: req.user.id });
    res.json(visitors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get single visitor request
router.get('/:id', auth, async (req, res) => {
  try {
    const visitor = await VisitorRequest.findById(req.params.id)
      .populate('resident_id', 'name apartmentNumber')
      .populate('security_id', 'name');
    res.json(visitor);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Approve visitor request
router.put('/:id/approve', auth, async (req, res) => {
  try {
    const visitor = await VisitorRequest.findByIdAndUpdate(
      req.params.id, 
      { request_status: 'Approved' }, 
      { new: true }
    ).populate('resident_id', 'name');
    res.json(visitor);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Reject visitor request
router.put('/:id/reject', auth, async (req, res) => {
  try {
    const visitor = await VisitorRequest.findByIdAndUpdate(
      req.params.id, 
      { request_status: 'Rejected' }, 
      { new: true }
    );
    res.json(visitor);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update visitor request status (Approve/Reject)
router.put('/:id/status', auth, async (req, res) => {
  try {
    const { request_status } = req.body;
    const visitor = await VisitorRequest.findByIdAndUpdate(
      req.params.id, 
      { request_status }, 
      { new: true }
    );
    res.json(visitor);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update check-out time
router.put('/:id/checkout', auth, async (req, res) => {
  try {
    const visitor = await VisitorRequest.findByIdAndUpdate(
      req.params.id, 
      { check_out_time: new Date() }, 
      { new: true }
    );
    res.json(visitor);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

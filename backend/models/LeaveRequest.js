const mongoose = require('mongoose');

const leaveRequestSchema = new mongoose.Schema({
  staffType: { type: String, enum: ['security', 'maintenance'], required: true },
  staffId: { type: mongoose.Schema.Types.ObjectId, required: true },
  staffName: { type: String, required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  reason: { type: String, required: true },
  status: { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' }
}, { timestamps: true });

module.exports = mongoose.model('LeaveRequest', leaveRequestSchema);

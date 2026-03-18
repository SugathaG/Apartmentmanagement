const mongoose = require('mongoose');

const maintenanceSchema = new mongoose.Schema({
  resident_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Resident', required: true },
  issue_type: { type: String, required: true },
  description: { type: String, required: true },
  status: { type: String, enum: ['Pending', 'In Progress', 'Completed'], default: 'Pending' },
  request_date: { type: Date, default: Date.now },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'MaintenanceStaff' },
  rating: { type: Number, min: 1, max: 5 },
  feedback: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('MaintenanceRequest', maintenanceSchema);

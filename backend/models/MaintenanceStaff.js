const mongoose = require('mongoose');

const maintenanceStaffSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  floorNumber: { type: Number },
  assignedDate: { type: Date },
  password: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('MaintenanceStaff', maintenanceStaffSchema);

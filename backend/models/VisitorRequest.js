const mongoose = require('mongoose');

const visitorSchema = new mongoose.Schema({
  visitor_name: { type: String, required: true },
  phone: { type: String, required: true },
  resident_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Resident', required: true },
  security_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Security', required: true },
  purpose: { type: String },
  request_status: { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' },
  check_in_time: { type: Date, default: Date.now },
  check_out_time: { type: Date }
}, { timestamps: true });

module.exports = mongoose.model('VisitorRequest', visitorSchema);

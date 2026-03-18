const mongoose = require('mongoose');

const securitySchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true, unique: true },
  shift_time: { type: String },
  gate_number: { type: String },
  password: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Security', securitySchema);

const mongoose = require('mongoose');

const residentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  apartmentNumber: { type: String, required: true },
  floorNumber: { type: Number, required: true },
  password: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Resident', residentSchema);

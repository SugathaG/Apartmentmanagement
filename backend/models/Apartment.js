const mongoose = require('mongoose');

const apartmentSchema = new mongoose.Schema({
  apartment_number: { type: String, required: true, unique: true },
  floor: { type: Number, required: true },
  type: { type: String, required: true },
  status: { type: String, enum: ['Occupied', 'Vacant'], default: 'Vacant' }
}, { timestamps: true });

module.exports = mongoose.model('Apartment', apartmentSchema);

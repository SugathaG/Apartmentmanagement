const mongoose = require('mongoose');

const billSchema = new mongoose.Schema({
  residentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Resident', required: true },
  floorNumber: { type: Number, required: true },
  billType: { type: String, required: true },
  amount: { type: Number, required: true },
  description: { type: String, required: true },
  dueDate: { type: Date, required: true },
  status: { type: String, enum: ['Pending', 'Paid'], default: 'Pending' },
  createdBy: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Bill', billSchema);
